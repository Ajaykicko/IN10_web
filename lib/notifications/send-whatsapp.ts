import { siteConfig } from "@/data/site";
import { toWhatsAppDigits } from "@/lib/utils/phone";

type SendResult = { ok: true } | { ok: false; error: string };

function getRecipientNumber(): string {
  return toWhatsAppDigits(
    process.env.WHATSAPP_RECEIVER_NUMBER ?? siteConfig.whatsapp
  );
}

async function sendViaCallMeBot(message: string): Promise<SendResult> {
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "CallMeBot not configured" };
  }

  const phone = getRecipientNumber();
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(message)}&apikey=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { ok: false, error: "CallMeBot request failed" };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "CallMeBot request failed" };
  }
}

async function sendViaWhatsAppCloud(message: string): Promise<SendResult> {
  const token = process.env.WHATSAPP_CLOUD_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    return { ok: false, error: "WhatsApp Cloud API not configured" };
  }

  const to = getRecipientNumber();

  try {
    const response = await fetch(
      `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { body: message },
        }),
      }
    );

    if (!response.ok) {
      return { ok: false, error: "WhatsApp Cloud API request failed" };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "WhatsApp Cloud API request failed" };
  }
}

export async function sendWhatsAppNotification(
  message: string
): Promise<SendResult> {
  const cloudResult = await sendViaWhatsAppCloud(message);
  if (cloudResult.ok) return cloudResult;

  return sendViaCallMeBot(message);
}
