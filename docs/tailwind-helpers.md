Tailwind helpers — TP Smart theme

Utilisation des tokens ajoutés dans `tailwind.config.ts` :

- Couleurs :
  - `bg-brand-primary`  -> fond violet
  - `text-brand-secondary` -> texte cyan
  - `bg-brand-card` -> cartes translucides

- Gradients :
  - `bg-hero` -> gradient hero (linear-gradient violet → cyan)
  - `bg-cta` -> gradient CTA (horizontal)

- Ombrage et blur :
  - `shadow-glow` -> glow violet autour d'un élément
  - `backdrop-blur-xs` -> très léger flou d'arrière-plan

Exemples :

```html
<div class="rounded-2xl bg-brand-card p-4 shadow-glow">
  <h2 class="text-white">Titre</h2>
  <p class="text-brand-secondary">Sous-texte</p>
</div>

<button class="px-4 py-2 rounded-lg bg-cta text-white font-semibold">Call to action</button>
```
