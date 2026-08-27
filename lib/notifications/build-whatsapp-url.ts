import { siteConfig } from "@/data/site";
import {
  formatWhatsAppMessage,
  type NotificationPayload,
} from "@/lib/notifications/send-notification-email";
import { whatsAppUrl } from "@/lib/utils/phone";

export function buildWhatsAppNotificationUrl(payload: NotificationPayload): string {
  return whatsAppUrl(siteConfig.whatsapp, formatWhatsAppMessage(payload));
}
