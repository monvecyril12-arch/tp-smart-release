import React, { useState } from 'react';

export default function CalculatorTP() {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [density, setDensity] = useState('');
  const [result, setResult] = useState<{ volume?: number; mass?: number; compacted?: number }>({});

  function calc() {
    const l = parseFloat(length.replace(',', '.'));
    const w = parseFloat(width.replace(',', '.'));
    const h = parseFloat(height.replace(',', '.'));
    const d = parseFloat(density.replace(',', '.'));
    if (!isFinite(l) || !isFinite(w) || !isFinite(h)) return;
    const volume = l * w * h;
    let mass, compacted;
    if (isFinite(d)) {
      mass = volume * d;
      compacted = mass * 0.92; // exemple : 8% de perte au compactage
    }
    setResult({ volume, mass, compacted });
  }

  return (
    <div className="bg-card p-4 rounded-xl shadow-glow max-w-md mx-auto my-6">
      <h2 className="text-xl font-bold mb-2">Calculatrice Matériaux TP</h2>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <input className="input" type="number" step="any" placeholder="Longueur (m)" value={length} onChange={e => setLength(e.target.value)} />
        <input className="input" type="number" step="any" placeholder="Largeur (m)" value={width} onChange={e => setWidth(e.target.value)} />
        <input className="input" type="number" step="any" placeholder="Hauteur (m)" value={height} onChange={e => setHeight(e.target.value)} />
        <input className="input" type="number" step="any" placeholder="Densité (t/m³)" value={density} onChange={e => setDensity(e.target.value)} />
      </div>
      <button className="btn-amber w-full mb-2" onClick={calc}>Calculer</button>
      <div className="text-sm">
        {result.volume !== undefined && <div>Volume : <b>{result.volume.toFixed(2)}</b> m³</div>}
        {result.mass !== undefined && <div>Masse : <b>{result.mass.toFixed(2)}</b> t</div>}
        {result.compacted !== undefined && <div>Masse compactée : <b>{result.compacted.toFixed(2)}</b> t</div>}
      </div>
      <div className="text-xs text-gray-500 mt-2">* Compactage estimé à 8% de perte</div>
    </div>
  );
}
