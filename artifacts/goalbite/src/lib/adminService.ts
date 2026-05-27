import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  deleteDoc,
  addDoc,
  serverTimestamp,
  onSnapshot,
  type Unsubscribe,
  type QueryDocumentSnapshot,
  getCountFromServer,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AdminConfig {
  features: {
    mealGeneration: boolean;
    progressTracking: boolean;
    ingredientPreferences: boolean;
    foodLogging: boolean;
    savedPlans: boolean;
  };
  limits: {
    freeDailyLogs: number;
    freeSavedPlans: number;
    freeAIRequestsPerDay: number;
    maxUploadSizeMB: number;
  };
  subscription: {
    premiumPriceINR: number;
    plansEnabled: boolean;
    trialDays: number;
    coupons: Array<{ code: string; discountPct: number; expiry: string; active: boolean }>;
  };
  app: {
    name: string;
    maintenanceMode: boolean;
    maintenanceMessage: string;
    bannerEnabled: boolean;
    bannerMessage: string;
    bannerType: "info" | "warning" | "success";
    contactEmail: string;
    termsUrl: string;
    privacyUrl: string;
    logoUrl: string;
  };
  ai: {
    enabled: boolean;
    provider: string;
    model: string;
    maxTokensPerRequest: number;
    dailyCostLimitUSD: number;
  };
  notifications: {
    announcementEnabled: boolean;
    announcementText: string;
    emailEnabled: boolean;
    lastSentAt: string;
  };
  updatedAt?: string;
}

export const DEFAULT_ADMIN_CONFIG: AdminConfig = {
  features: {
    mealGeneration: true,
    progressTracking: true,
    ingredientPreferences: true,
    foodLogging: true,
    savedPlans: true,
  },
  limits: {
    freeDailyLogs: 3,
    freeSavedPlans: 3,
    freeAIRequestsPerDay: 10,
    maxUploadSizeMB: 5,
  },
  subscription: {
    premiumPriceINR: 299,
    plansEnabled: true,
    trialDays: 0,
    coupons: [],
  },
  app: {
    name: "GoalBite",
    maintenanceMode: false,
    maintenanceMessage: "We're updating GoalBite. Back shortly!",
    bannerEnabled: false,
    bannerMessage: "",
    bannerType: "info",
    contactEmail: "",
    termsUrl: "",
    privacyUrl: "",
    logoUrl: "",
  },
  ai: {
    enabled: true,
    provider: "openai",
    model: "gpt-4o-mini",
    maxTokensPerRequest: 2000,
    dailyCostLimitUSD: 10,
  },
  notifications: {
    announcementEnabled: false,
    announcementText: "",
    emailEnabled: false,
    lastSentAt: "",
  },
};

export interface AdminUserRecord {
  uid: string;
  name?: string;
  email?: string;
  isAdmin?: boolean;
  banned?: boolean;
  subscription?: { status: string; subscriptionId?: string; activatedAt?: string };
  createdAt?: any;
  updatedAt?: any;
}

export interface AuditEntry {
  id?: string;
  adminUid: string;
  adminEmail?: string;
  action: string;
  targetUid?: string;
  targetEmail?: string;
  details?: string;
  timestamp: any;
}

export interface FeedbackItem {
  id?: string;
  uid?: string;
  email?: string;
  type: "feedback" | "bug" | "contact";
  message: string;
  status: "open" | "in_progress" | "resolved" | "closed";
  createdAt?: any;
}

// ─── Admin Config ─────────────────────────────────────────────────────────────

const CONFIG_REF = () => doc(db, "adminConfig", "settings");

export async function getAdminConfig(): Promise<AdminConfig> {
  try {
    const snap = await getDoc(CONFIG_REF());
    if (!snap.exists()) return DEFAULT_ADMIN_CONFIG;
    return { ...DEFAULT_ADMIN_CONFIG, ...snap.data() } as AdminConfig;
  } catch {
    return DEFAULT_ADMIN_CONFIG;
  }
}

export async function updateAdminConfig(partial: Partial<AdminConfig>): Promise<void> {
  const ref = CONFIG_REF();
  await setDoc(ref, { ...partial, updatedAt: new Date().toISOString() }, { merge: true });
}

export function subscribeToAdminConfig(cb: (config: AdminConfig) => void): Unsubscribe {
  return onSnapshot(CONFIG_REF(), (snap) => {
    if (snap.exists()) {
      cb({ ...DEFAULT_ADMIN_CONFIG, ...snap.data() } as AdminConfig);
    } else {
      cb(DEFAULT_ADMIN_CONFIG);
    }
  });
}

// ─── Users ───────────────────────────────────────────────────────────────────

export async function getUserPage(
  pageSize = 20,
  lastDoc?: QueryDocumentSnapshot
): Promise<{ users: AdminUserRecord[]; lastDoc: QueryDocumentSnapshot | null }> {
  const usersRef = collection(db, "users");
  let q = query(usersRef, orderBy("updatedAt", "desc"), limit(pageSize));
  if (lastDoc) q = query(usersRef, orderBy("updatedAt", "desc"), startAfter(lastDoc), limit(pageSize));

  const snap = await getDocs(q);
  const users: AdminUserRecord[] = snap.docs.map((d) => ({
    uid: d.id,
    ...(d.data() as Omit<AdminUserRecord, "uid">),
  }));
  const last = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
  return { users, lastDoc: last as QueryDocumentSnapshot | null };
}

export async function searchUsers(searchQuery: string): Promise<AdminUserRecord[]> {
  const q = query(
    collection(db, "users"),
    where("email", ">=", searchQuery),
    where("email", "<=", searchQuery + "\uf8ff"),
    limit(20)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...(d.data() as Omit<AdminUserRecord, "uid">) }));
}

export async function getUserById(uid: string): Promise<AdminUserRecord | null> {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  return { uid: snap.id, ...(snap.data() as Omit<AdminUserRecord, "uid">) };
}

export async function updateUserFields(uid: string, fields: Partial<AdminUserRecord>): Promise<void> {
  await updateDoc(doc(db, "users", uid), { ...fields, updatedAt: serverTimestamp() });
}

export async function grantPremium(uid: string): Promise<void> {
  await updateDoc(doc(db, "users", uid), {
    subscription: {
      status: "active",
      subscriptionId: "admin_grant",
      activatedAt: new Date().toISOString(),
      grantedByAdmin: true,
    },
    updatedAt: serverTimestamp(),
  });
}

export async function revokePremium(uid: string): Promise<void> {
  await updateDoc(doc(db, "users", uid), {
    subscription: {
      status: "cancelled",
      cancelledAt: new Date().toISOString(),
      revokedByAdmin: true,
    },
    updatedAt: serverTimestamp(),
  });
}

export async function banUser(uid: string): Promise<void> {
  await updateDoc(doc(db, "users", uid), { banned: true, updatedAt: serverTimestamp() });
}

export async function unbanUser(uid: string): Promise<void> {
  await updateDoc(doc(db, "users", uid), { banned: false, updatedAt: serverTimestamp() });
}

export async function deleteUserData(uid: string): Promise<void> {
  await deleteDoc(doc(db, "users", uid));
}

export async function setAdminRole(uid: string, isAdmin: boolean): Promise<void> {
  await updateDoc(doc(db, "users", uid), { isAdmin, updatedAt: serverTimestamp() });
}

export async function getTotalUserCount(): Promise<number> {
  try {
    const snap = await getCountFromServer(collection(db, "users"));
    return snap.data().count;
  } catch {
    return 0;
  }
}

export async function getPremiumUserCount(): Promise<number> {
  try {
    const q = query(
      collection(db, "users"),
      where("subscription.status", "in", ["active", "authenticated"])
    );
    const snap = await getCountFromServer(q);
    return snap.data().count;
  } catch {
    return 0;
  }
}

export async function getRecentUsers(count = 5): Promise<AdminUserRecord[]> {
  const q = query(collection(db, "users"), orderBy("updatedAt", "desc"), limit(count));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...(d.data() as Omit<AdminUserRecord, "uid">) }));
}

// ─── Audit Log ───────────────────────────────────────────────────────────────

export async function logAdminAction(entry: Omit<AuditEntry, "id" | "timestamp">): Promise<void> {
  try {
    await addDoc(collection(db, "adminConfig", "settings", "auditLog"), {
      ...entry,
      timestamp: serverTimestamp(),
    });
  } catch {
  }
}

export async function getAuditLog(count = 50): Promise<AuditEntry[]> {
  try {
    const q = query(
      collection(db, "adminConfig", "settings", "auditLog"),
      orderBy("timestamp", "desc"),
      limit(count)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditEntry, "id">) }));
  } catch {
    return [];
  }
}

// ─── Feedback / Support ───────────────────────────────────────────────────────

export async function getFeedbackList(count = 50): Promise<FeedbackItem[]> {
  try {
    const q = query(collection(db, "feedback"), orderBy("createdAt", "desc"), limit(count));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FeedbackItem, "id">) }));
  } catch {
    return [];
  }
}

export async function updateFeedbackStatus(id: string, status: FeedbackItem["status"]): Promise<void> {
  await updateDoc(doc(db, "feedback", id), { status });
}

export async function submitFeedback(item: Omit<FeedbackItem, "id" | "status">): Promise<void> {
  await addDoc(collection(db, "feedback"), {
    ...item,
    status: "open",
    createdAt: serverTimestamp(),
  });
}
