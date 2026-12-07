const { onRequest } = require("firebase-functions/https");
const { defineSecret } = require("firebase-functions/params");
const logger = require("firebase-functions/logger");

// Set with: firebase functions:secrets:set EMAILJS_SERVICE_ID (etc.)
const EMAILJS_SERVICE_ID = defineSecret("EMAILJS_SERVICE_ID");
const EMAILJS_TEMPLATE_ID = defineSecret("EMAILJS_TEMPLATE_ID");
const EMAILJS_PUBLIC_KEY = defineSecret("EMAILJS_PUBLIC_KEY");
const EMAILJS_PRIVATE_KEY = defineSecret("EMAILJS_PRIVATE_KEY");

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit: 3 messages per IP per 10 minutes.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;
const hits = new Map();

const isRateLimited = (ip) => {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length >= RATE_MAX) {
        hits.set(ip, recent);
        return true;
    }
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear();
    return false;
};

const clean = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

exports.contact = onRequest(
    {
        region: "europe-west1",
        secrets: [EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY],
        maxInstances: 2,
        concurrency: 20,
        memory: "256MiB",
        timeoutSeconds: 15,
    },
    async (req, res) => {
        if (req.method !== "POST") {
            res.set("Allow", "POST").status(405).json({ error: "method_not_allowed" });
            return;
        }
        if (!req.is("application/json")) {
            res.status(415).json({ error: "unsupported_media_type" });
            return;
        }

        const body = req.body || {};
        // Honeypot: pretend success so bots do not retry.
        if (body.website) {
            res.status(200).json({ ok: true });
            return;
        }

        const name = clean(body.name, MAX_NAME);
        const email = clean(body.email, MAX_EMAIL);
        const message = clean(body.message, MAX_MESSAGE);
        if (!name || !message || !EMAIL_PATTERN.test(email)) {
            res.status(400).json({ error: "invalid_input" });
            return;
        }

        // Behind Firebase Hosting the client IP is the first X-Forwarded-For entry.
        const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
        const ip = forwarded || req.ip || "unknown";
        if (isRateLimited(ip)) {
            res.status(429).json({ error: "too_many_requests" });
            return;
        }

        try {
            const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    service_id: EMAILJS_SERVICE_ID.value(),
                    template_id: EMAILJS_TEMPLATE_ID.value(),
                    user_id: EMAILJS_PUBLIC_KEY.value(),
                    accessToken: EMAILJS_PRIVATE_KEY.value(),
                    template_params: { user_name: name, user_email: email, message },
                }),
                signal: AbortSignal.timeout(10_000),
            });
            if (!response.ok) {
                logger.error("EmailJS error", { status: response.status, body: await response.text() });
                res.status(502).json({ error: "send_failed" });
                return;
            }
            res.status(200).json({ ok: true });
        } catch (error) {
            logger.error("EmailJS request failed", error);
            res.status(502).json({ error: "send_failed" });
        }
    }
);
