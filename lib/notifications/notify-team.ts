import {
  formatWhatsAppMessage,
  sendNotificationEmail,
  type NotificationPayload,
} from "@/lib/notifications/send-notification-email";
import { sendWhatsAppNotification } from "@/lib/notifications/send-whatsapp";

export async function notifyTeam(payload: NotificationPayload) {
  const whatsappMessage = formatWhatsAppMessage(payload);

  const [emailResult, whatsappResult] = await Promise.all([
    sendNotificationEmail(payload),
    sendWhatsAppNotification(whatsappMessage),
  ]);

  return {
    emailSent: emailResult.ok,
    whatsappSent: whatsappResult.ok,
  };
}
