import React, { useState } from "react";
import { Calculator, HelpCircle } from "lucide-react";

export default function Landing() {
  const [showClickMap, setShowClickMap] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-b from-bg/80 via-zinc-950 to-black text-zinc-100 font-sans">
      {/* Click map help button */}
      <button className="fixed bottom-6 right-6 z-50 bg-amber-400 text-black rounded-full shadow-lg p-3 hover:bg-amber-300 transition" title="Aide navigation" onClick={()=>setShowClickMap(v=>!v)}><HelpCircle className="w-6 h-6"/></button>
      {showClickMap && (
        <div className="fixed bottom-20 right-6 z-50 bg-white dark:bg-zinc-900 rounded-xl shadow-xl p-4 w-80 border border-amber-400">
          <div className="font-bold mb-2 text-amber-600">Click map (parcours utilisateur)</div>
          <ul className="text-sm space-y-2">
            <li><b>Télécharger Windows</b> : bouton <code>data-cta="download-windows"</code></li>
            <li><b>Android – Play Store</b> : bouton <code>data-cta="playstore"</code></li>
            <li><b>Voir Plans IA</b> : bouton <code>#plans-ia</code> + “Voir un exemple”</li>
            <li><b>Passer en Premium</b> : <code>#pricing</code> → bouton <code>data-cta="premium-upgrade"</code></li>
            <li><b>FAQ</b> : <code>#faq</code> → ouvrir “Données locales ?”</li>
            <li><b>Guide d’installation</b> : <code>#download</code> → lien modal</li>
          </ul>
          <button className="mt-4 text-xs text-amber-600 underline" onClick={()=>setShowClickMap(false)}>Fermer</button>
        </div>
      )}
      {/* HEADER / NAV */}
      <header className="sticky top-0 z-10 bg-black/80 border-b border-white/10 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 font-extrabold tracking-wide" title="Accueil TP Smart">
            <Calculator className="w-7 h-7 text-amber-400" />
            <span className="text-xl">Compagnon TP</span>
          </a>
          <nav className="flex items-center gap-6 text-sm font-semibold">
            <a href="#features">Fonctionnalités</a>
            <a href="#plans-ia">Plans IA</a>
            <a href="#pricing">Tarifs</a>
            <a href="#faq">FAQ</a>
            <a href="#download">Télécharger</a>
          </nav>
        </div>
      </header>
      {/* HERO */}
      <section id="hero" className="py-20 text-center bg-gradient-to-b from-amber-50/10 to-black">
        <h1 className="text-4xl font-extrabold mb-4">Votre assistant chantier TP</h1>
        <p className="text-lg text-zinc-300 mb-8">Gestion, calculs, plans IA, PDF, Premium…</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/TP_Smart_1.0.0_x64-setup.exe" className="px-6 py-3 rounded-lg bg-amber-400 text-black font-bold shadow text-lg" data-cta="download-windows">Télécharger Windows (.exe)</a>
          <a href="https://play.google.com/store/apps/details?id=tp.smart" className="px-6 py-3 rounded-lg bg-black/80 text-amber-400 font-bold border border-amber-400 text-lg" data-cta="playstore">Android sur le Play Store</a>
        </div>
      </section>
      {/* FEATURES */}
      <section id="features" className="py-16 bg-black/90">
        <h2 className="text-2xl font-bold mb-8 text-center">Fonctionnalités</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-amber-50/10" onClick={()=>{}}>
            <div className="font-semibold mb-2">Gestion de chantier</div>
            <div className="text-zinc-400">Notes, photos, suivi, PDF…</div>
          </div>
          <div className="p-6 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-amber-50/10" onClick={()=>document.getElementById('assistant')?.scrollIntoView({behavior:'smooth'})}>
            <div className="font-semibold mb-2">Assistant TP</div>
            <div className="text-zinc-400">Calculs, fiches, aide terrain…</div>
          </div>
          <div className="p-6 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-amber-50/10" onClick={()=>{}}>
            <div className="font-semibold mb-2">Export PDF</div>
            <div className="text-zinc-400">Rapports, synthèses, partage…</div>
          </div>
          <div className="p-6 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-amber-50/10" onClick={()=>{}}>
            <div className="font-semibold mb-2">Thèmes</div>
            <div className="text-zinc-400">Sombre/clair, adaptatif…</div>
          </div>
        </div>
      </section>
      {/* PLANS IA */}
      <section id="plans-ia" className="py-16 bg-gradient-to-b from-black to-zinc-900 text-center">
        <h2 className="text-2xl font-bold mb-6">Plans IA</h2>
        <p className="mb-6 text-zinc-400">Lecture automatique, métrés, exemples…</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
          <button className="px-5 py-2 rounded-lg bg-amber-400 text-black font-semibold shadow" onClick={()=>alert('Exemple modal')} id="plans-ia-example">Voir un exemple</button>
          <a href="#download" className="px-5 py-2 rounded-lg bg-black/80 text-amber-400 font-semibold border border-amber-400">Essayer dans l’app</a>
        </div>
      </section>
      {/* PRICING */}
      <section id="pricing" className="py-16 bg-black/95 text-center">
        <h2 className="text-2xl font-bold mb-8">Tarifs</h2>
        <div className="flex flex-col sm:flex-row gap-8 justify-center">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 w-72">
            <div className="font-bold text-lg mb-2">Gratuit</div>
            <div className="mb-4 text-zinc-400">1 chantier, PDF simple, calculs basiques…</div>
            <a href="#download" className="px-4 py-2 rounded-lg bg-amber-400 text-black font-semibold shadow" id="try-free">Essayer Gratuit</a>
          </div>
          <div className="bg-gradient-to-br from-amber-400 to-yellow-200 border border-amber-400 rounded-xl p-6 w-72">
            <div className="font-bold text-lg mb-2">Premium</div>
            <div className="mb-4 text-zinc-700">Chantiers illimités, IA, PDF avancé…</div>
            <a href="#premium-how" className="px-4 py-2 rounded-lg bg-black/80 text-amber-400 font-semibold border border-amber-400" data-cta="premium-upgrade">Passer en Premium</a>
            <div className="mt-2 text-xs text-zinc-700">10€/mois</div>
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section id="faq" className="py-16 bg-black/90 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center">FAQ</h2>
        <details className="mb-4 bg-white/5 rounded-lg p-4" open>
          <summary className="font-semibold cursor-pointer">Données locales ?</summary>
          <div className="mt-2 text-zinc-400">Toutes vos données restent sur votre appareil, sauf si vous activez explicitement la synchronisation cloud ou l’IA.</div>
        </details>
        <details className="mb-4 bg-white/5 rounded-lg p-4">
          <summary className="font-semibold cursor-pointer">Comment activer le Premium ?</summary>
          <div className="mt-2 text-zinc-400">Voir section Premium ci-dessous.</div>
        </details>
      </section>
      {/* DOWNLOAD */}
      <section id="download" className="py-16 bg-gradient-to-b from-black to-zinc-900 text-center">
        <h2 className="text-2xl font-bold mb-6">Télécharger TP Smart</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
          <a href="/TP_Smart_1.0.0_x64-setup.exe" className="px-6 py-3 rounded-lg bg-amber-400 text-black font-bold shadow text-lg" data-cta="download-windows">Télécharger Windows</a>
          <a href="https://play.google.com/store/apps/details?id=tp.smart" className="px-6 py-3 rounded-lg bg-black/80 text-amber-400 font-bold border border-amber-400 text-lg" data-cta="playstore">Android – Play Store</a>
        </div>
        <button className="mt-4 underline text-amber-400" onClick={()=>alert('Guide installation modal')} id="guide-install">Guide d’installation</button>
      </section>
      {/* PREMIUM HOW */}
      <section id="premium-how" className="py-16 bg-black/95 text-center">
        <h2 className="text-2xl font-bold mb-6">Activer Premium</h2>
        <p className="mb-4 text-zinc-400">Dans l’app : Paramètres → Activation Premium</p>
        <button className="px-4 py-2 rounded-lg bg-amber-400 text-black font-semibold shadow" onClick={()=>alert('Voir étapes modal')}>Voir les étapes en image</button>
      </section>
    </div>
  );
}
