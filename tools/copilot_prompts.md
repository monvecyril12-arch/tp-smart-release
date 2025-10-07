# Prompts prêts pour GitHub Copilot Chat

Ce fichier contient des prompts en français que vous pouvez copier/coller dans GitHub Copilot Chat (ou Copilot) pour qu'il effectue les mêmes vérifications et génère les commandes nécessaires.

Important : ne collez jamais un token sensible dans une conversation publique. Utilisez la saisie masquée via PowerShell.

---

## 1) Prompt : diagnostiquer le token et afficher les scopes

Contexte à coller dans Copilot Chat :

"Contexte : J'essaie de publier une release GitHub et j'obtiens HTTP 403 lors de la création de la release. Le dépôt est `monvecyril12-arch/tp-smart-release`.
Je veux :
1. Les commandes PowerShell exactes (secure) pour tester l'authentification au point d'accès `https://api.github.com/user` et afficher l'entête `X-OAuth-Scopes`.
2. Une interprétation possible des valeurs retournées dans `X-OAuth-Scopes` (que signifient les scopes et quelle permission manque typiquement pour créer une release).
3. Une checklist courte de corrections (PAT classique vs token fine-grained, autorisation SSO org, membership repo).

Préfère une réponse courte et fourni les commandes dans des blocs de code PowerShell prêts à copier/coller." 

---

## 2) Prompt : générer le script PowerShell pour créer une release et uploader 2 fichiers

Contexte à coller dans Copilot Chat :

"Contexte : dépôt `monvecyril12-arch/tp-smart-release`. J'ai deux fichiers locaux :
- `.\src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe`
- `.\src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi`

Génère un script PowerShell complet et sécurisé qui :
1. Lit le token GitHub en entrée masquée.
2. Définit `$env:GH_TOKEN`.
3. Crée la release `v1.0.0` si elle n'existe pas.
4. Uploade les deux fichiers attachés à la release.
5. Affiche les URLs de téléchargement des artifacts.
6. Gère proprement les erreurs HTTP et affiche des messages d'aide (ex : 401, 403, chemins invalides).

Fourni le script dans un bloc de code PowerShell prêt à exécuter." 

---

## 3) Prompt : diagnostiquer HTTP 403 / SSO Organisation

Contexte à coller dans Copilot Chat :

"Contexte : la création de release retourne HTTP 403 'Resource not accessible by personal access token'. Le dépôt appartient à une organisation possible avec SSO.
Je veux :
- Commandes et checks pour détecter si le dépôt est dans une org et si l'authentification SSO est requise.
- Étapes concrètes pour autoriser un token fine‑grained au niveau organisationnel (où cliquer dans l'UI GitHub pour autoriser le token à l'org).
- Si l'org demande une approbation, générer le texte à envoyer à l'admin pour demander l'autorisation du token (message court prêt à copier).

Réponds en français et fournis des instructions point par point." 

---

## 4) Prompt : vérifier la présence des artefacts dans le repo local

Contexte à coller dans Copilot Chat :

"Contexte : je veux vérifier localement que les fichiers d'installateurs existent dans le projet.
Je veux :
- Les commandes PowerShell pour lister et vérifier la taille/horodatage des deux fichiers :
  - `.\src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe`
  - `.\src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi`
- Un exemple de sortie attendue et ce qu'il faut faire si un fichier manque.

Fournis les commandes dans un bloc PowerShell." 

---

## 5) Prompt : coordination Copilot ↔ Assistant (moi)

Contexte à coller dans Copilot Chat :

"Je vais travailler avec un assistant externe (un agent) qui va analyser ici la sortie des commandes. Ton rôle :
1. Génère les commandes PowerShell nécessaires (diagnostic du token, création de release, upload des fichiers) et fournis-les dans des blocs de code.
2. N'exécute rien automatiquement. Demande à l'utilisateur d'exécuter et de copier-coller la sortie ici.
3. Lorsque je (l'utilisateur) colle la sortie, analyse-la et propose l'action corrective immédiate (titre court + commande exacte).

À la fin, répond uniquement par : 'PRÊT : commandes générées' et affiche les commandes dans des blocs de code."

---

## Mode d'emploi rapide

1. Ouvrez GitHub Copilot Chat dans VS Code.
2. Copiez un des prompts ci‑dessus et collez‑le dans Copilot Chat.
3. Demandez à Copilot : "Fais la même chose et fournis les commandes" — Copilot renverra les commandes prêtes.
4. Exécutez les commandes localement (attention au token ; utilisez la saisie masquée PowerShell) et copiez-collez la sortie ici.
5. Je l'analyserai et je vous indiquerai la correction ou je finaliserai la publication.

---

Si vous voulez, je peux aussi générer un fichier `tools/release_local_helper.ps1` prêt à exécuter (non automatique) pour automatiser les étapes; dites‑le et je l'ajouterai.