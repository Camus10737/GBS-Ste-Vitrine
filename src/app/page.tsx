import Image from "next/image";
import { Mail, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fcfcfa] text-[#45454b]">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
          <Image
            src="/logo.jpg"
            alt="GBS - G B-Sécurité Sarl"
            width={720}
            height={397}
            priority
            className="h-auto w-full"
          />
        </div>

        <span className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#fbf5c4] px-4 py-1.5 text-sm font-medium text-[#5c5a1e]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#d9c937]" />
          Site en maintenance
        </span>

        <h1 className="mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Notre site est en cours de mise à jour
        </h1>
        <p className="mt-4 max-w-xl text-lg text-[#77777c]">
          Nous travaillons à vous offrir une meilleure expérience. Nous serons
          de retour très bientôt. En attendant, notre équipe reste à votre
          disposition.
        </p>

        <div className="mt-10 flex w-full max-w-xl flex-col gap-4 sm:flex-row">
          <a
            href="tel:+224622308431"
            className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#2a2870] px-6 py-4 font-semibold text-white transition hover:bg-[#3a379a]"
          >
            <Phone className="h-5 w-5 text-[#f4ec5c]" />
            622 30 84 31
          </a>
          <a
            href="mailto:contact@gbssecurite.com"
            className="flex flex-1 items-center justify-center gap-3 rounded-xl border border-black/10 bg-white px-6 py-4 font-semibold transition hover:bg-[#fbf5c4]/60"
          >
            <Mail className="h-5 w-5" />
            contact@gbssecurite.com
          </a>
        </div>
      </main>

      <footer className="px-4 py-6 text-center text-sm text-[#a3a3a8]">
        <p className="font-semibold text-[#77777c]">
          RCCM : GC-KAL/040.699A/2012 <span className="mx-2">·</span> NIF :
          337675003
        </p>
        <p className="mt-1">
          © {new Date().getFullYear()} G B-Sécurité Sarl. Tous droits réservés.
        </p>
        <p className="mt-3 text-xs">Développé par Faso Digital Solutions</p>
      </footer>
    </div>
  );
}
