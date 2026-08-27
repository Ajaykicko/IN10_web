export function openWhatsApp(url?: string) {
  if (!url) return;
  window.location.assign(url);
}
