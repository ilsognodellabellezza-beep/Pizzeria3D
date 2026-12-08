import Link from "next/link";
import QRCode from "qrcode";
import { SITE } from "@/lib/site";

/** Un solo QR code, che porta alla pagina «Ordina» */
export async function OrderQr() {
  const svg = await QRCode.toString(`${SITE.url}/ordina`, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#1c1a19", light: "#ffffff" } });
  return (
    <section className="bg-farina py-16" aria-labelledby="qr">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brace-dark">Scansiona</p>
        <h2 id="qr" className="mt-2 font-serif text-4xl font-bold">Ordina dal tuo telefono</h2>
        <p className="mt-2 text-pietra">Inquadra il codice con la fotocamera e scegli la tua pizza.</p>
        <Link href="/ordina" aria-label="Ordina online" className="mt-6 block h-48 w-48 overflow-hidden rounded-2xl bg-white ring-1 ring-lava/10 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
    </section>
  );
}
