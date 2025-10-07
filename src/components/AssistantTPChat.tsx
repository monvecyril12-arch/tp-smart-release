import React, { useRef, useState } from "react";
import { Send, X, Bot, User } from "lucide-react";

const SYSTEM_PROMPT = `Tu es Assistant TP dans l’application Compagnon TP. (Prompt complet à injecter ici, voir README ou prompt fourni)`;

export default function AssistantTPChat({ open, onClose }: { open: boolean, onClose: () => void }) {
  const [messages, setMessages] = useState([
    { role: "system", content: SYSTEM_PROMPT },
    { role: "assistant", content: "Bonjour, je suis l’assistant TP. Pose-moi ta question chantier, calcul ou plan !" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // À personnaliser : stocker la clé API dans un .env.local (VITE_OPENAI_KEY) ou via l'UI (champ caché pour test)
  // Typage pour Vite env
  // Accès compatible Vite/TS
  const OPENAI_API_KEY = (import.meta as unknown as { env: { VITE_OPENAI_KEY?: string } }).env.VITE_OPENAI_KEY || "";

  async function sendMessage() {
    if (!input.trim()) return;
    setMessages(msgs => [...msgs, { role: "user", content: input }]);
    setInput("");
    setLoading(true);
    try {
      const userMessages = messages.filter(m => m.role !== "system").concat({ role: "user", content: input });
      const payload = {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...userMessages.map(({role,content})=>({role,content}))
        ],
        max_tokens: 256,
        temperature: 0.7
      };
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Erreur API OpenAI");
      const data = await res.json();
      const content = data.choices?.[0]?.message?.content || "[Erreur IA]";
      setMessages(msgs => [...msgs, { role: "assistant", content }]);
    } catch (e) {
      setMessages(msgs => [...msgs, { role: "assistant", content: "[Erreur appel OpenAI]" }]);
    }
    setLoading(false);
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/30">
      <div className="bg-white dark:bg-zinc-900 rounded-t-2xl shadow-2xl w-full max-w-md mx-auto mb-0 p-0 flex flex-col border-t border-amber-400">
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
          <div className="flex items-center gap-2 font-bold text-amber-600"><Bot className="w-5 h-5"/>Assistant TP</div>
          <button onClick={onClose} className="text-zinc-400 hover:text-amber-500"><X className="w-5 h-5"/></button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3" style={{maxHeight:400}}>
          {messages.filter(m=>m.role!=="system").map((m,i)=>(
            <div key={i} className={"flex gap-2 items-start " + (m.role==="user"?"justify-end flex-row-reverse":"justify-start") }>
              {m.role==="assistant" ? <Bot className="w-5 h-5 mt-1 text-amber-400"/> : <User className="w-5 h-5 mt-1 text-zinc-400"/>}
              <div className={"rounded-xl px-3 py-2 max-w-[80%] text-sm " + (m.role==="assistant"?"bg-amber-50 text-zinc-900 dark:bg-zinc-800 dark:text-amber-200":"bg-amber-400 text-black")}>{m.content}</div>
            </div>
          ))}
          {loading && <div className="text-xs text-zinc-400">Assistant TP réfléchit…</div>}
        </div>
        <form className="flex gap-2 p-3 border-t border-white/10" onSubmit={e=>{e.preventDefault();sendMessage();}}>
          <input ref={inputRef} className="flex-1 px-3 py-2 rounded-lg bg-black/10 border border-white/10 outline-none focus:border-amber-400/60 text-black dark:text-white" placeholder="Pose ta question chantier…" value={input} onChange={e=>setInput(e.target.value)} disabled={loading}/>
          <button type="submit" className="bg-amber-400 text-black rounded-lg px-3 py-2 font-bold disabled:opacity-50" disabled={loading || !input.trim()}><Send className="w-4 h-4"/></button>
        </form>
      </div>
    </div>
  );
}
