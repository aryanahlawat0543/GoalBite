import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import {
  getSubscriptionInfo,
  saveSubscriptionInfo,
  type SubscriptionInfo,
} from "@/lib/firestoreService";

interface SubscriptionContextType {
  isPremium: boolean;
  subscription: SubscriptionInfo | null;
  loading: boolean;
  openCheckout: () => Promise<void>;
  cancelSubscription: () => Promise<void>;
  refreshSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | null>(null);

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).Razorpay) { resolve(); return; }
    const existing = document.querySelector('script[src*="checkout.razorpay.com"]');
    if (existing) { resolve(); return; }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay checkout script"));
    document.head.appendChild(script);
  });
}

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
  const [loading, setLoading] = useState(false);

  const isPremium =
    subscription?.status === "active" ||
    subscription?.status === "authenticated";

  async function refreshSubscription() {
    if (!user) return;
    try {
      const info = await getSubscriptionInfo(user.uid);
      if (info) {
        if (
          (info.status === "active" || info.status === "authenticated") &&
          info.subscriptionId
        ) {
          try {
            const res = await fetch(
              `/api/razorpay/subscription-status?subscription_id=${info.subscriptionId}`
            );
            if (res.ok) {
              const data = await res.json();
              if (data.status && data.status !== info.status) {
                const updated = { ...info, status: data.status as SubscriptionInfo["status"] };
                await saveSubscriptionInfo(user.uid, updated);
                setSubscription(updated);
                return;
              }
            }
          } catch {
          }
        }
        setSubscription(info);
      } else {
        setSubscription(null);
      }
    } catch {
      setSubscription(null);
    }
  }

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      return;
    }
    setLoading(true);
    refreshSubscription().finally(() => setLoading(false));
  }, [user?.uid]);

  async function openCheckout() {
    if (!user) throw new Error("Must be logged in to subscribe");

    await loadRazorpayScript();

    const res = await fetch("/api/razorpay/create-subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid: user.uid, email: user.email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to create subscription");

    const { subscriptionId, keyId } = data;

    return new Promise<void>((resolve, reject) => {
      const options = {
        key: keyId,
        subscription_id: subscriptionId,
        name: "GoalBite",
        description: "Premium Plan — ₹299/month",
        image: "/goalbite-logo.png",
        prefill: {
          email: user.email ?? "",
          name: user.displayName ?? "",
        },
        theme: { color: "#10b981" },
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_subscription_id: string;
          razorpay_signature: string;
        }) {
          try {
            const verifyRes = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                uid: user.uid,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_subscription_id: response.razorpay_subscription_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              const subInfo: SubscriptionInfo = {
                status: "active",
                subscriptionId: response.razorpay_subscription_id,
                paymentId: response.razorpay_payment_id,
                activatedAt: new Date().toISOString(),
              };
              await saveSubscriptionInfo(user.uid, subInfo);
              setSubscription(subInfo);
              resolve();
            } else {
              reject(new Error(verifyData.error || "Payment verification failed"));
            }
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: () => reject(new Error("dismissed")),
        },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    });
  }

  async function cancelSubscription() {
    if (!user || !subscription?.subscriptionId) return;

    const res = await fetch("/api/razorpay/cancel-subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uid: user.uid,
        subscription_id: subscription.subscriptionId,
      }),
    });

    if (res.ok) {
      const updated: SubscriptionInfo = {
        ...subscription,
        status: "cancelled",
        cancelledAt: new Date().toISOString(),
      };
      await saveSubscriptionInfo(user.uid, updated);
      setSubscription(updated);
    } else {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || "Failed to cancel subscription");
    }
  }

  return (
    <SubscriptionContext.Provider
      value={{ isPremium, subscription, loading, openCheckout, cancelSubscription, refreshSubscription }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error("useSubscription must be used within SubscriptionProvider");
  return ctx;
}
