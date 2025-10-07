# Activation Premium (Compagnon TP)

## Mode développeur (local)
- Crée un fichier texte `premium.key` (ex : `PREMIUM-TEST-1234`)
- Place-le dans le dossier de l'app ou charge-le via l'UI (Paramètres)
- Redémarre l'app : le mode Premium est activé (chantiers illimités, plans IA, etc.)

## Mode production (utilisateur final)
- Après paiement, l'utilisateur reçoit une clé premium (format texte)
- Il la colle dans l'UI ou place le fichier dans le dossier de l'app
- L'app vérifie la clé localement (ou via API si cloud activé)

## Sécurité
- Jamais de clé en dur dans le frontend
- Vérification côté Tauri (Rust) possible pour plus de sécurité

## Stripe-ready
- L'intégration Stripe peut être activée pour générer et délivrer des clés premium automatiquement après paiement
- Voir README_RELEASE.md pour publication
