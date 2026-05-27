import json
import logging
import re

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel

from backend.otp_store import create_otp, verify_otp
from backend.email_service import is_email_configured, send_otp_email
import backend.razorpay_service as rzp_svc

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="GoalBite API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

_EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def _valid_email(v: str) -> bool:
    return bool(_EMAIL_RE.match(v))


# ─── Health ──────────────────────────────────────────────────────────────────

@app.get("/api/healthz")
def health_check():
    return {"status": "ok"}


# ─── OTP Auth ────────────────────────────────────────────────────────────────

class SendOtpRequest(BaseModel):
    email: str
    name: str


class VerifyOtpRequest(BaseModel):
    email: str
    otp: str


@app.post("/api/auth/send-otp")
async def send_otp(body: SendOtpRequest):
    email = body.email.strip()
    name = body.name.strip()

    if not _valid_email(email):
        return JSONResponse(status_code=400, content={"error": "invalid_email", "message": "Please provide a valid email address."})
    if not name:
        return JSONResponse(status_code=400, content={"error": "invalid_name", "message": "Name is required."})

    result = create_otp(email)
    if result.get("too_soon"):
        return JSONResponse(status_code=429, content={"error": "too_soon", "message": "Please wait 30 seconds before requesting a new code."})

    otp = result["otp"]

    if not is_email_configured():
        logger.warning("SMTP not configured — OTP for %s: %s (demo mode)", email, otp)
        return {"success": True, "demo": True, "_devOtp": otp}

    try:
        send_otp_email(email, otp, name)
        return {"success": True}
    except Exception as exc:
        logger.error("Failed to send OTP email to %s: %s", email, exc)
        return JSONResponse(status_code=500, content={"error": "email_failed", "message": "Failed to send verification email. Please check your email address and try again."})


@app.post("/api/auth/verify-otp")
def verify_otp_route(body: VerifyOtpRequest):
    email = body.email.strip()
    otp = body.otp.strip()

    if not _valid_email(email):
        return JSONResponse(status_code=400, content={"error": "invalid_email", "message": "Invalid email address."})
    if not re.match(r"^\d{6}$", otp):
        return JSONResponse(status_code=400, content={"error": "invalid_format", "message": "OTP must be a 6-digit code."})

    result = verify_otp(email, otp)

    match result:
        case "ok":
            return {"success": True}
        case "not_found":
            return JSONResponse(status_code=400, content={"error": "not_found", "message": "No pending verification for this email. Please request a new code."})
        case "expired":
            return JSONResponse(status_code=400, content={"error": "expired", "message": "This code has expired. Please request a new one."})
        case "invalid":
            return JSONResponse(status_code=400, content={"error": "invalid", "message": "Incorrect code. Please try again."})
        case "too_many_attempts":
            return JSONResponse(status_code=429, content={"error": "too_many_attempts", "message": "Too many incorrect attempts. Please request a new code."})
        case _:
            return JSONResponse(status_code=500, content={"error": "unknown", "message": "Something went wrong. Please try again."})


# ─── Razorpay ────────────────────────────────────────────────────────────────

class CreateSubscriptionRequest(BaseModel):
    uid: str
    email: str


class VerifyPaymentRequest(BaseModel):
    uid: str
    razorpay_payment_id: str
    razorpay_subscription_id: str
    razorpay_signature: str


class CancelSubscriptionRequest(BaseModel):
    uid: str
    subscription_id: str


@app.get("/api/razorpay/config")
def razorpay_config():
    if not rzp_svc.is_configured():
        return JSONResponse(status_code=503, content={"error": "not_configured", "message": "Razorpay is not configured."})
    return {"keyId": rzp_svc.RAZORPAY_KEY_ID}


@app.post("/api/razorpay/create-subscription")
async def create_subscription(body: CreateSubscriptionRequest):
    if not rzp_svc.is_configured():
        return JSONResponse(status_code=503, content={"error": "not_configured", "message": "Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET as environment secrets."})

    uid = body.uid.strip()
    email = body.email.strip()
    if not uid:
        return JSONResponse(status_code=400, content={"error": "missing_uid"})

    try:
        sub = rzp_svc.create_subscription(uid, email)
        return {
            "subscriptionId": sub["id"],
            "keyId": rzp_svc.RAZORPAY_KEY_ID,
            "planId": sub.get("plan_id", ""),
        }
    except Exception as e:
        logger.error("Failed to create Razorpay subscription for uid %s: %s", uid, e)
        return JSONResponse(status_code=500, content={"error": "subscription_failed", "message": str(e)})


@app.post("/api/razorpay/verify-payment")
async def verify_payment(body: VerifyPaymentRequest):
    if not rzp_svc.is_configured():
        return JSONResponse(status_code=503, content={"error": "not_configured"})

    valid = rzp_svc.verify_payment_signature(
        body.razorpay_payment_id,
        body.razorpay_subscription_id,
        body.razorpay_signature,
    )

    if not valid:
        logger.warning("Invalid Razorpay payment signature for uid %s", body.uid)
        return JSONResponse(status_code=400, content={"error": "invalid_signature", "message": "Payment signature verification failed."})

    try:
        sub = rzp_svc.fetch_subscription(body.razorpay_subscription_id)
        return {
            "success": True,
            "status": sub.get("status"),
            "subscriptionId": sub["id"],
            "planId": sub.get("plan_id"),
            "chargeAt": sub.get("charge_at"),
        }
    except Exception as e:
        logger.error("Subscription fetch failed after verification: %s", e)
        return {"success": True, "status": "active", "subscriptionId": body.razorpay_subscription_id}


@app.get("/api/razorpay/subscription-status")
async def subscription_status(subscription_id: str):
    if not rzp_svc.is_configured():
        return JSONResponse(status_code=503, content={"error": "not_configured"})
    if not subscription_id:
        return JSONResponse(status_code=400, content={"error": "missing_subscription_id"})
    try:
        sub = rzp_svc.fetch_subscription(subscription_id)
        return {
            "status": sub.get("status"),
            "subscriptionId": sub["id"],
            "planId": sub.get("plan_id"),
            "chargeAt": sub.get("charge_at"),
            "endAt": sub.get("end_at"),
        }
    except Exception as e:
        logger.error("Failed to fetch subscription %s: %s", subscription_id, e)
        return JSONResponse(status_code=500, content={"error": "fetch_failed", "message": str(e)})


@app.post("/api/razorpay/cancel-subscription")
async def cancel_subscription(body: CancelSubscriptionRequest):
    if not rzp_svc.is_configured():
        return JSONResponse(status_code=503, content={"error": "not_configured"})
    try:
        result = rzp_svc.cancel_subscription(body.subscription_id)
        logger.info("Cancelled subscription %s for uid %s", body.subscription_id, body.uid)
        return {"success": True, "status": result.get("status")}
    except Exception as e:
        logger.error("Failed to cancel subscription %s: %s", body.subscription_id, e)
        return JSONResponse(status_code=500, content={"error": "cancel_failed", "message": str(e)})


@app.post("/api/razorpay/webhook")
async def razorpay_webhook(request: Request):
    body = await request.body()
    signature = request.headers.get("x-razorpay-signature", "")

    if not rzp_svc.verify_webhook_signature(body, signature):
        logger.warning("Razorpay webhook: invalid signature — rejected")
        return JSONResponse(status_code=400, content={"error": "invalid_signature"})

    try:
        event = json.loads(body)
        event_type = event.get("event", "")
        entity = event.get("payload", {}).get("subscription", {}).get("entity", {})
        sub_id = entity.get("id", "")
        status = entity.get("status", "")
        uid = entity.get("notes", {}).get("uid", "unknown")
        logger.info("Razorpay webhook: event=%s sub=%s status=%s uid=%s", event_type, sub_id, status, uid)
    except Exception as e:
        logger.error("Webhook parse error: %s", e)

    return {"received": True}
