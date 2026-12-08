import "server-only";
import * as webpush from "web-push";
import { formatEuro } from "./pricing";
import { cleanEnv, SITE } from "./site";
import { getServiceSupabase } from "./supabase/server";
import type { OrderWithItems } from "./types";

/** Notifica push allo staff per un nuovo ordine. Non lancia mai: un errore qui non deve bloccare l'ordine. */
export async function pushNewOrder(order: OrderWithItems) {
  const publicKey = cleanEnv(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY);
  const privateKey = cleanEnv(process.env.VAPID_PRIVATE_KEY);
  if (!publicKey || !privateKey) return;
  try {
    const sb = getServiceSupabase();
    const { data, error } = await sb.from("push_subscriptions").select("endpoint, p256dh, auth");
    if (error) throw error;
    const payload = JSON.stringify({
      title: `Nuovo ordine n° ${order.number}`,
      body: `${order.type === "delivery" ? "Consegna" : "Asporto"} · ${formatEuro(order.total)} · ${order.customer_name}`,
      tag: `order-${order.id}`,
    });
    await Promise.all(
      (data ?? []).map(async (s) => {
        try {
          await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, {
            vapidDetails: { subject: SITE.url.startsWith("https://") ? SITE.url : "https://natixlapizza.it", publicKey, privateKey },
            TTL: 3600,
            urgency: "high",
            timeout: 5000,
          });
        } catch (e) {
          const status = (e as { statusCode?: number }).statusCode;
          // 404/410: il dispositivo non è più iscritto
          if (status === 404 || status === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
          else console.error("notifica push", e);
        }
      }),
    );
  } catch (e) {
    console.error("notifica push", e);
  }
}
