# TRADE OS — Guide d'installation

## Structure du dossier
```
tradeos-electron/
├── main.js          ← Electron (ne pas toucher)
├── package.json     ← Config (ne pas toucher)
├── src/
│   └── index.html   ← Ton app complète
└── README.md
```

---

## ✅ Étape 1 — Installer les dépendances

Ouvre un terminal dans le dossier `tradeos-electron/` et tape :

```bash
npm install
```

Ça va télécharger Electron (~100 Mo). Attends que ce soit fini.

---

## ▶️ Étape 2 — Lancer l'app en mode dev

Pour tester que ça marche :

```bash
npm start
```

L'app s'ouvre. Tu peux la fermer (elle se cache dans la barre des tâches en bas à droite).

---

## 📦 Étape 3 — Créer le .exe installable

```bash
npm run build
```

Ça crée un dossier `dist/` avec un `.exe` installable.
Lance-le, TRADE OS s'installe comme une vraie app Windows.

---

## 💡 Utilisation quotidienne

- **Double-clic sur l'icône** dans la barre des tâches (systray, en bas à droite) → ouvre l'app
- **Fermer la fenêtre** → l'app reste en arrière-plan dans le systray, elle ne se ferme pas
- **Clic droit sur l'icône systray** → menu rapide (TradingView, Calendrier, Quitter)
- Les données sont sauvegardées automatiquement dans le localStorage de l'app

---

## ⚠️ Si npm run build échoue

Essaie d'abord de vérifier que node et npm sont bien installés :
```bash
node --version
npm --version
```

Si l'erreur parle d'icône manquante, c'est normal si tu n'as pas de fichier `src/icon.ico`.
Dans ce cas retire ces lignes du package.json dans la section "win" :
```json
"icon": "src/icon.ico"
```

---

## 🔄 Mettre à jour l'app

Tu veux changer quelque chose ? Modifie `src/index.html` directement.
Puis relance `npm run build` pour regénérer le .exe.
