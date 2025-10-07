

import React, { useEffect, useMemo, useState } from "react";
import { motion } from 'framer-motion';
import { Calculator, MapPin, Sun, Moon, FileDown, Building2, Plus, PackageSearch, Users, Crown } from "lucide-react";
import BrandCard from './components/BrandCard';
import Button from './components/Button';
import CalculatorTP from './components/CalculatorTP';
import jsPDF from "jspdf";
import Landing from "./Landing";
import AssistantTPChat from './components/AssistantTPChat';

/* Types */
type Update = { id:number; note:string; photo?:string; date:string };
type Site = { id:number; name:string; location?:string; updates:Update[] };

/* Helpers */
const fmt = (d = new Date()) => d.toLocaleString();

async function exportSitePDF(site: Site) {
  const doc = new jsPDF({ unit:"pt", format:"a4" });
  // @ts-ignore
  const w = doc.internal.pageSize.getWidth();
  // @ts-ignore
  const h = doc.internal.pageSize.getHeight();
  let y = 56;

  // @ts-ignore
  doc.setFont("helvetica","bold"); doc.setFontSize(18);
  doc.text("Compagnon TP — Export de chantier", 56, y); y += 30;
  // @ts-ignore
  doc.setFont("helvetica","normal"); doc.setFontSize(12);
  doc.text(`Nom : ${site.name}`, 56, y); y += 18;
  if (site.location) { doc.text(`Lieu : ${site.location}`, 56, y); y += 18; }
  doc.text(`Mises à jour : ${site.updates.length}`, 56, y); y += 20;

  for (const u of site.updates) {
    const need = u.photo ? 220 : 80;
    if (y + need > h - 56) { doc.addPage(); y = 56; }
    // @ts-ignore
    doc.setFont("helvetica","bold"); doc.text(u.date, 56, y); y += 16;
    // @ts-ignore
    doc.setFont("helvetica","normal");
    const wrapped = (doc as any).splitTextToSize(u.note || "(aucune note)", w - 112);
    doc.text(wrapped, 56, y); y += wrapped.length * 14 + 10;

    if (u.photo) {
      try {
        const res = await fetch(u.photo);
        const blob = await res.blob();
        const dataUrl = await new Promise<string>((resolve)=>{
          const fr = new FileReader();
          fr.onload = () => resolve(fr.result as string);
          fr.readAsDataURL(blob);
        });
        // @ts-ignore
        doc.addImage(dataUrl, "JPEG", 56, y, w-112, 160, undefined, "FAST");
        y += 172;
      } catch {}
    }
    // @ts-ignore
    doc.setDrawColor(190); doc.line(56, y, w-56, y); y += 10;
  }

  const fname = `TP-Smart_${site.name.replace(/[^a-z0-9_-]/gi,"_")}.pdf`;
  doc.save(fname);
}

function App() {
  // Fournisseurs matériaux/matériel (étendu)
  type Supplier = { id:number; name:string; type:string; location?:string; contact?:string };
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id:1, name:"Point P", type:"Granulats", location:"Nantes", contact:"02 40 00 00 00" },
    { id:2, name:"Lafarge Béton", type:"Béton", location:"St-Herblain", contact:"02 40 11 22 33" },
    { id:3, name:"Colas Enrobés", type:"Enrobé", location:"Rezé", contact:"02 40 22 33 44" },
    { id:4, name:"Kiloutou TP", type:"Location engins", location:"Carquefou", contact:"02 40 55 66 77" },
  ]);
  const [supplierSearch, setSupplierSearch] = useState("");
  const filteredSuppliers = useMemo(() => suppliers.filter(s =>
    s.name.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    s.type.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    (s.location?.toLowerCase().includes(supplierSearch.toLowerCase()) ?? false)
  ), [suppliers, supplierSearch]);
  const [newSupplier, setNewSupplier] = useState({ name:"", type:"", location:"", contact:"" });
  const addSupplier = () => {
    if (!newSupplier.name.trim() || !newSupplier.type.trim()) { alert("Nom et type requis"); return; }
    setSuppliers([{ id:Date.now(), ...newSupplier }, ...suppliers]);
    setNewSupplier({ name:"", type:"", location:"", contact:"" });
  };
  // Affichage calculatrice TP (modal)
  function CalculatorModal({ open, onClose }: { open: boolean, onClose: () => void }) {
    if (!open) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-xl p-0 max-w-lg w-full relative">
          <button className="absolute top-2 right-2 text-zinc-400 hover:text-amber-500" onClick={onClose} title="Fermer"><span aria-hidden>×</span></button>
          <CalculatorTP />
        </div>
      </div>
    );
  }
  // Toggle landing/app (mettre sur false pour l'app, true pour la landing)
  const [showLanding, setShowLanding] = useState(false);
  if (showLanding) return <Landing />;
  const [showAssistant, setShowAssistant] = useState(false);
  /* Thème */
  const prefersDark = typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const [dark, setDark] = useState(prefersDark);
  useEffect(()=>{ 
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  /* Données */
  const [sites, setSites] = useState<Site[]>(()=> JSON.parse(localStorage.getItem("TP_SITES") || "[]"));
  const [activeId, setActiveId] = useState<number | null>(sites[0]?.id ?? null);
  const active = useMemo(()=> sites.find(s=>s.id===activeId) || null, [sites, activeId]);
  useEffect(()=>{ localStorage.setItem("TP_SITES", JSON.stringify(sites)); }, [sites]);

  /* Forms */
  const [newSite, setNewSite] = useState({ name:"", location:"" });
  const [newUpd, setNewUpd]   = useState({ note:"", photo:"" });

  const addSite = ()=>{
    if (sites.length >= 1) { alert("Version gratuite : 1 chantier max."); return; }
    const name = newSite.name.trim();
    if (!name) { alert("Nom du chantier requis."); return; }
    const s: Site = { id: Date.now(), name, location: newSite.location.trim(), updates: [] };
    setSites([s, ...sites]); setActiveId(s.id);
    setNewSite({ name:"", location:"" });
  };
  const addUpdate = ()=>{
    if (!active) return;
    const note = newUpd.note.trim();
    const photo = newUpd.photo.trim();
    if (!note && !photo) { alert("Ajoute une note ou une photo."); return; }
    const u: Update = { id: Date.now(), note, photo: photo || undefined, date: fmt() };
    setSites(sites.map(s=> s.id===active.id ? { ...s, updates:[u, ...s.updates] } : s));
    setNewUpd({ note:"", photo:"" });
  };

  /* Stats */
  const [progress, setProgress] = useState(62);
  const [registrations, setRegistrations] = useState(152);
  useEffect(()=>{
    const t1 = setInterval(()=> setProgress(p => p<100? p+1:100), 4000);
    const t2 = setInterval(()=> setRegistrations(r => r + Math.floor(Math.random()*3)), 6000);
    return ()=>{ clearInterval(t1); clearInterval(t2); };
  }, []);

  const [showCalc, setShowCalc] = useState(false);
  return (
  <div className="min-h-screen bg-gradient-to-b from-bg/80 via-zinc-950 to-black text-zinc-100 font-sans">
      {/* Topbar */}
      <motion.header initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="sticky top-0 z-10 backdrop-blur border-b border-white/10 bg-black/30">
        <div className="mx-auto max-w-7xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-extrabold tracking-wide">
            <Calculator className="w-6 h-6 text-amber" />
            <span className="text-lg">Compagnon TP</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={()=>setDark(d=>!d)} className="px-2.5 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition" data-tour="toggle-theme" id="toggle-theme">
              {dark ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>}
            </button>
            <Button variant="amber" onClick={()=>setShowCalc(true)} className="inline-flex items-center gap-2" data-tour="assistant-open" id="assistant-open"><Calculator className="w-4 h-4"/>Calculatrice</Button>
            <Button variant="ghost" onClick={()=>setShowAssistant(true)} className="inline-flex items-center gap-2" data-tour="assistant-open" id="assistant-open-ia"><span role="img" aria-label="Bot">🤖</span> Assistant TP</Button>
            <button onClick={()=>alert("Premium bientôt disponible")} className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-tr from-amber to-yellow-300 text-black font-semibold shadow" data-tour="premium-activate" id="premium-activate">
              <Crown className="w-4 h-4"/><span>Premium bientôt dispo</span>
            </button>
          </div>
  <CalculatorModal open={showCalc} onClose={()=>setShowCalc(false)} />
  <AssistantTPChat open={showAssistant} onClose={()=>setShowAssistant(false)} />
        </div>
      </motion.header>

      <div className="mx-auto max-w-7xl px-4 py-4">
        <BrandCard>
          <div className="mt-2 text-sm text-white/80">Bienvenue — voici un aperçu du thème.</div>
        </BrandCard>
      </div>

      {/* Layout */}
      <div className="mx-auto max-w-7xl px-4 py-4 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4">
        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="card" data-section="list-chantiers" id="list-chantiers">
            <div className="flex items-center gap-2 font-semibold mb-3">
              <Building2 className="w-4 h-4 text-amber-400"/><span>Chantiers</span>
            </div>
            <div className="space-y-2">
              <input className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 outline-none focus:border-amber/60" placeholder="Nom du chantier" value={newSite.name} onChange={e=>setNewSite({...newSite, name:e.target.value})} data-tour="new-chantier" id="new-chantier"/>
              <input className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 outline-none focus:border-amber/60" placeholder="Lieu (facultatif)" value={newSite.location} onChange={e=>setNewSite({...newSite, location:e.target.value})}/>
              <Button variant="amber" onClick={addSite} className="w-full inline-flex items-center justify-center gap-2">
                <Plus className="w-4 h-4"/><span>Ajouter</span>
              </Button>

              <select className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 outline-none focus:border-amber-400/60" value={activeId ?? ""} onChange={e=>setActiveId(e.target.value ? Number(e.target.value) : null)}>
                <option value="">— Sélectionner —</option>
                {sites.map(s=> <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>

              <p className="text-xs text-zinc-400">Gratuit : 1 chantier maximum</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 font-semibold mb-2">
              <PackageSearch className="w-4 h-4 text-amber-400"/><span>Fournisseurs matériaux & matériel</span>
            </div>
            <p className="text-sm text-zinc-400 mb-2">
              Recherche, ajout et gestion de vos fournisseurs locaux (gratuit). Suggestions avancées → <b>Premium</b> (bientôt).
            </p>
            <input className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 outline-none focus:border-amber/60 mb-2" placeholder="Rechercher fournisseur, type, ville..." value={supplierSearch} onChange={e=>setSupplierSearch(e.target.value)} />
            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto mb-2">
              {filteredSuppliers.length === 0 && <div className="text-xs text-zinc-400">Aucun résultat</div>}
              {filteredSuppliers.map(s=>(
                <div key={s.id} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-2 py-1 rounded bg-black/20 border border-white/10">
                  <span className="font-semibold text-amber-400">{s.name}</span>
                  <span className="text-xs text-zinc-300">{s.type}</span>
                  {s.location && <span className="text-xs text-zinc-400">{s.location}</span>}
                  {s.contact && <span className="text-xs text-zinc-400">{s.contact}</span>}
                </div>
              ))}
            </div>
            <div className="mt-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                <input className="flex-1 px-2 py-1 rounded bg-black/20 border border-white/10 text-xs" placeholder="Nom" value={newSupplier.name} onChange={e=>setNewSupplier(s=>({...s, name:e.target.value}))} />
                <input className="flex-1 px-2 py-1 rounded bg-black/20 border border-white/10 text-xs" placeholder="Type (béton, engin...)" value={newSupplier.type} onChange={e=>setNewSupplier(s=>({...s, type:e.target.value}))} />
                <input className="flex-1 px-2 py-1 rounded bg-black/20 border border-white/10 text-xs" placeholder="Ville" value={newSupplier.location} onChange={e=>setNewSupplier(s=>({...s, location:e.target.value}))} />
                <input className="flex-1 px-2 py-1 rounded bg-black/20 border border-white/10 text-xs" placeholder="Contact" value={newSupplier.contact} onChange={e=>setNewSupplier(s=>({...s, contact:e.target.value}))} />
                <Button variant="amber" className="text-xs px-2 py-1" onClick={addSupplier}>Ajouter</Button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 font-semibold mb-2">
              <Users className="w-4 h-4 text-amber-400"/><span>Bêta Premium</span>
            </div>
            <div className="flex items-end gap-2">
              <div className="text-3xl font-extrabold leading-none">{registrations}</div>
              <div className="text-xs text-zinc-400 pb-1">inscrits</div>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden mt-3">
              <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-300" style={{width:`${progress}%`}} />
            </div>
            <p className="text-xs text-zinc-400 mt-2">Développement en cours… {progress}%</p>
          </div>
        </aside>

        {/* Main */}
        <main className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 font-semibold mb-3">
              <MapPin className="w-4 h-4 text-amber-400"/><span>Journal de chantier</span>
            </div>

            {!active && sites.length === 0 && (
              <div className="text-zinc-400 text-sm">Crée un chantier pour commencer.</div>
            )}

            {active && (
              <>
                <div className="flex flex-col md:flex-row gap-2 md:items-center">
                  <input className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 outline-none focus:border-amber-400/60" placeholder="Note du jour…" value={newUpd.note} onChange={e=>setNewUpd({...newUpd, note:e.target.value})}/>
                  <input className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 outline-none focus:border-amber-400/60" placeholder="URL d'une photo (optionnel)" value={newUpd.photo} onChange={e=>setNewUpd({...newUpd, photo:e.target.value})}/>
                  <Button variant="primary" onClick={addUpdate} className="px-3 py-2 inline-flex items-center gap-2 justify-center">Ajouter</Button>
                  <Button variant="ghost" onClick={()=>exportSitePDF(active)} className="inline-flex items-center gap-2" data-tour="export-pdf" id="export-pdf"> <FileDown className="w-4 h-4"/><span>PDF</span> </Button>
                </div>

                <div className="grid gap-3 mt-4">
                  {active.updates.map(u=>(
                    <div key={u.id} className="rounded-xl border border-white/10 bg-black/30 p-3" data-section="details-chantier" id="details-chantier">
                      <div className="text-xs text-zinc-400 mb-1">{u.date}</div>
                      {u.note && <div className="mb-2">{u.note}</div>}
                      {u.photo && (
                        <img className="w-full max-w-xl h-48 object-cover rounded-lg border border-white/10" src={u.photo} alt="photo chantier"/>
                      )}
                    </div>
                  ))}
                  {active.updates.length===0 && <div className="text-sm text-zinc-400">Aucune mise à jour pour l’instant.</div>}
                </div>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-zinc-300" data-section="assistant-calc-basic" id="assistant-calc-basic">
            <div className="flex items-center gap-2 font-semibold mb-2">
              <Calculator className="w-4 h-4 text-amber-400"/><span>Calculs TP</span>
            </div>
            <CalculatorTP />
            <p className="mt-2 text-xs text-zinc-400">Accès gratuit : volumes, masse, compactage. Calculs avancés (bordures, béton, enrobés…) → <b>Premium bientôt</b>.</p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;


