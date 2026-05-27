import hashlib
import hmac
import logging
import os

import razorpay

logger = logging.getLogger(__name__)

RAZORPAY_KEY_ID = os.environ.get("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET = os.environ.get("RAZORPAY_KEY_SECRET", "")
RAZORPAY_WEBHOOK_SECRET = os.environ.get("RAZORPAY_WEBHOOK_SECRET", "")
RAZORPAY_PLAN_ID = os.environ.get("RAZORPAY_PLAN_ID", "")


def is_configured() -> bool:
    return bool(RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET)


def get_client() -> razorpay.Client:
    if not is_configured():
        raise ValueError("Razorpay keys not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.")
    return razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))


def get_or_create_plan() -> str:
    if RAZORPAY_PLAN_ID:
        return RAZORPAY_PLAN_ID

    client = get_client()

    try:
        plans = client.plan.all({"count": 50})
        for plan in plans.get("items", []):
            item = plan.get("item", {})
            if (
                item.get("name") == "GoalBite Premium"
                and item.get("amount") == 29900
                and item.get("currency") == "INR"
                and plan.get("period") == "monthly"
                and plan.get("interval") == 1
            ):
                logger.info("Reusing existing Razorpay plan: %s", plan["id"])
                return plan["id"]
    except Exception as e:
        logger.warning("Could not list plans: %s", e)

    plan = client.plan.create({
        "period": "monthly",
        "interval": 1,
        "item": {
            "name": "GoalBite Premium",
            "amount": 29900,
            "currency": "INR",
            "description": "Unlimited meal plans, ingredient-based generation, full GoalBite access",
        },
    })
    logger.info("Created Razorpay plan: %s", plan["id"])
    return plan["id"]


def create_subscription(uid: str, email: str) -> dict:
    client = get_client()
    plan_id = get_or_create_plan()

    sub = client.subscription.create({
        "plan_id": plan_id,
        "total_count": 120,
        "quantity": 1,
        "customer_notify": 1,
        "notes": {"uid": uid, "email": email},
    })
    logger.info("Created subscription %s for uid %s", sub["id"], uid)
    return sub


def verify_payment_signature(payment_id: str, subscription_id: str, signature: str) -> bool:
    message = f"{payment_id}|{subscription_id}"
    expected = hmac.new(
        RAZORPAY_KEY_SECRET.encode("utf-8"),
        message.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, signature)


def verify_webhook_signature(body: bytes, signature: str) -> bool:
    if not RAZORPAY_WEBHOOK_SECRET:
        logger.warning("RAZORPAY_WEBHOOK_SECRET not set — skipping webhook verification (demo mode)")
        return True
    expected = hmac.new(
        RAZORPAY_WEBHOOK_SECRET.encode("utf-8"),
        body,
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, signature)


def fetch_subscription(subscription_id: str) -> dict:
    client = get_client()
    return client.subscription.fetch(subscription_id)


def cancel_subscription(subscription_id: str) -> dict:
    client = get_client()
    return client.subscription.cancel(subscription_id, {"cancel_at_cycle_end": 0})
