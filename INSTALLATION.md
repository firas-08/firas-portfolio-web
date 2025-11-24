# 🚀 Guide d'Installation - Firas.AI Frontend

## Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn
- Backend FastAPI lancé sur http://localhost:8000

## Installation rapide

```bash
# 1. Aller dans le dossier frontend
cd /home/firas/MSIAM/ChatBot/firas-chatbot/frontend

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur **http://localhost:3000** 🎉

## Vérification du Backend

Avant de lancer le frontend, assurez-vous que le backend est actif :

```bash
# Dans un autre terminal, depuis le dossier backend
cd /home/firas/MSIAM/ChatBot/firas-chatbot/backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Structure des fichiers créés

```
frontend/
├── index.html                          # Page HTML principale
├── package.json                        # Configuration npm
├── vite.config.js                      # Configuration Vite
├── README.md                           # Documentation
├── INSTALLATION.md                     # Ce fichier
│
├── src/
│   ├── index.jsx                       # Point d'entrée React
│   ├── App.jsx                         # Composant principal avec toutes les sections
│   │
│   ├── components/
│   │   ├── AnimatedBackground.jsx      # Fond animé avec particules mathématiques
│   │   ├── ChatBox.jsx                 # Boîte de chat principale
│   │   ├── ChatMessage.jsx             # Composant message individuel
│   │   └── InputBox.jsx                # Zone de saisie de texte
│   │
│   └── styles/
│       ├── App.css                     # Styles principaux (hero, sections, etc.)
│       └── chatbot.css                 # Styles spécifiques au chat
```

## Fonctionnalités implémentées

### 🎨 Design & Animations
- ✅ Fond animé avec particules mathématiques et symboles de code
- ✅ Navigation sticky avec effet de scroll
- ✅ Animations d'apparition fluides
- ✅ Gradients colorés modernes
- ✅ Fenêtre de code avec syntaxe colorée

### 📱 Sections de la page
- ✅ **Hero Section** : Présentation accrocheuse avec CTA
- ✅ **À propos** : 3 cartes (Mathématiques, Informatique, IA)
- ✅ **Fonctionnalités** : 4 capacités du chatbot
- ✅ **Chatbot** : Interface de chat complète
- ✅ **Footer** : Liens et formule mathématique du jour

### 💬 Interface Chat
- ✅ Messages utilisateur et bot avec avatars
- ✅ Timestamps sur les messages
- ✅ Indicateur de saisie animé
- ✅ Gestion des erreurs de connexion
- ✅ Scroll automatique vers les nouveaux messages
- ✅ Message de bienvenue automatique
- ✅ Design responsive

### 🎯 Thème Math & CS
- ✅ Symboles mathématiques : π, ∑, ∫, λ, ∂, ∞, α, β, γ, θ
- ✅ Symboles de code : </>, { }, [ ], ( ), &&, ||, ==, !=
- ✅ Formules mathématiques stylisées
- ✅ Fenêtre de code avec style éditeur
- ✅ Couleurs inspirées de l'informatique et des mathématiques

## Commandes disponibles

```bash
# Développement (avec hot reload)
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

## Personnalisation

### Couleurs
Modifiez les variables CSS dans `src/styles/App.css` :

```css
:root {
    --primary-color: #4a90e2;       /* Bleu principal */
    --secondary-color: #7b68ee;      /* Violet secondaire */
    --accent-color: #ff6b6b;         /* Rouge accent */
    /* ... autres couleurs ... */
}
```

### Backend URL
Si le backend est sur un autre port, modifiez l'URL dans `src/components/ChatBox.jsx` :

```javascript
const response = await fetch('http://localhost:VOTRE_PORT/chat', {
    // ...
});
```

## Problèmes courants

### Le chatbot ne répond pas
- ✅ Vérifiez que le backend est lancé
- ✅ Vérifiez l'URL du backend (http://localhost:8000)
- ✅ Vérifiez la console du navigateur pour les erreurs CORS

### Les animations ne fonctionnent pas
- ✅ Vérifiez que les fichiers CSS sont bien importés
- ✅ Videz le cache du navigateur (Ctrl+Shift+R)

### npm install échoue
- ✅ Vérifiez votre version de Node.js (`node --version`)
- ✅ Essayez de supprimer `node_modules` et `package-lock.json` puis réinstallez

## Support des navigateurs

- ✅ Chrome (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

## Performance

Le site est optimisé pour :
- 🚀 Chargement rapide avec Vite
- ⚡ Animations GPU-accelerated
- 📦 Build optimisé en production
- 🎯 Lazy loading des composants

## Prochaines étapes

1. Lancez `npm install`
2. Lancez `npm run dev`
3. Ouvrez http://localhost:3000
4. Profitez de votre magnifique chatbot ! 🎉

---

**Bon développement !** 💻✨

Si vous rencontrez des problèmes, consultez le fichier README.md ou vérifiez les logs dans la console.
