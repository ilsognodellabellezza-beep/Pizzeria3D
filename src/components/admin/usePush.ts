"use client";

import { useEffect, useState } from "react";
import { savePushSubscription } from "@/app/admin/actions";

const PUBLIC_KEY = (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "").trim();

const supported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

async function subscribe() {
  await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
  const registration = await navigator.serviceWorker.ready;
  const sub = (await registration.pushManager.getSubscription()) ?? (await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUBLIC_KEY }));
  const r = await savePushSubscription(sub.toJSON());
  if (!r.ok) throw new Error(r.error);
}

/** Notifiche push su questo dispositivo: arrivano anche con il pannello chiuso */
export function usePush() {
  const [enabled, setEnabled] = useState(false);

  // se il permesso c'è già, rinnovo l'iscrizione a ogni apertura del pannello
  useEffect(() => {
    if (!PUBLIC_KEY || !supported() || Notification.permission !== "granted") return;
    subscribe().then(() => setEnabled(true), (e) => console.error(e));
  }, []);

  const enable = async () => {
    if (!PUBLIC_KEY) return alert("Notifiche non ancora configurate sul server (mancano le chiavi VAPID).");
    if (!supported()) return alert("Questo browser non supporta le notifiche. Su iPhone: Condividi → «Aggiungi alla schermata Home», poi apri il gestionale da quell'icona.");
    if ((await Notification.requestPermission()) !== "granted") return alert("Notifiche bloccate: consentile dalle impostazioni del browser per questo sito.");
    try {
      await subscribe();
      setEnabled(true);
    } catch (e) {
      alert(`Impossibile attivare le notifiche: ${e instanceof Error ? e.message : "errore"}`);
    }
  };

  return { enabled, enable };
}
