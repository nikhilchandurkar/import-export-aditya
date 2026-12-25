export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "quote_basket_toggle"
  | "quote_form_start"
  | "quote_form_submit"
  | "product_view";

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  const w = window as unknown as {
    gtag?: (
      command: string,
      action: string,
      eventParams?: Record<string, string | number | boolean>
    ) => void;
    clarity?: (method: string, key: string, value: string) => void;
  };

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, params);
  }
  if (typeof w.clarity === "function") {
    w.clarity("set", "last_event", eventName);
  }
}
