# Firas.AI - Frontend Chatbot 🤖

Une interface web moderne et élégante pour le chatbot IA de Firas, avec un thème mathématiques et informatique.

## ✨ Fonctionnalités

- 🎨 Design moderne avec animations fluides
- 📐 Thème mathématiques et informatique
- 🤖 Interface de chat interactive et réactive
- 📱 Responsive design (mobile, tablette, desktop)
- ⚡ Animations et effets visuels avancés
- 🎯 Particules animées en arrière-plan
- 💬 Messages avec avatars et timestamps

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```

## 🎯 Structure du projet

```
frontend/
├── src/
│   ├── components/
│   │   ├── AnimatedBackground.jsx  # Fond animé avec particules
│   │   ├── ChatBox.jsx             # Composant principal du chat
│   │   ├── ChatMessage.jsx         # Messages individuels
│   │   └── InputBox.jsx            # Zone de saisie
│   ├── styles/
│   │   ├── App.css                 # Styles généraux de l'application
│   │   └── chatbot.css             # Styles du chatbot
│   ├── App.jsx                     # Composant principal
│   └── index.jsx                   # Point d'entrée
├── index.html                      # HTML principal
├── package.json                    # Dépendances
└── vite.config.js                  # Configuration Vite
```

## 🎨 Thème et Design

Le design utilise un thème mathématiques et informatique avec :
- Symboles mathématiques animés (π, ∑, ∫, λ, ∂, ∞)
- Symboles de code (<>, {}, [], etc.)
- Gradients colorés et modernes
- Animations fluides et transitions élégantes
- Fenêtre de code style éditeur

## 🔗 Backend

Assurez-vous que le backend est lancé sur `http://localhost:8000` avant d'utiliser le chatbot.

```bash
# Dans le dossier backend
uvicorn main:app --reload
```

## 📝 Technologies utilisées

- React 18
- Vite (build tool ultra-rapide)
- CSS3 (animations, gradients, flexbox, grid)
- Canvas API (pour les particules animées)

## 🌟 Sections de la page

1. **Hero Section** - Présentation avec animation de code
2. **À propos** - Cartes présentant les compétences (Math, CS, AI)
3. **Fonctionnalités** - Liste des capacités du chatbot
4. **Chatbot** - Interface de chat interactive
5. **Footer** - Informations et formule du jour

## 🎯 Personnalisation

Pour personnaliser les couleurs, modifiez les variables CSS dans `src/styles/App.css` :

```css
:root {
    --primary-color: #4a90e2;
    --secondary-color: #7b68ee;
    --accent-color: #ff6b6b;
    ...
}
```

## 📱 Responsive

L'interface s'adapte automatiquement à toutes les tailles d'écran :
- Desktop (> 1200px)
- Tablette (768px - 1200px)
- Mobile (< 768px)

## 🚀 Déploiement

Pour déployer en production :

```bash
npm run build
```

Les fichiers optimisés seront dans le dossier `dist/`.

## 💡 Conseils

- Le chatbot se connecte automatiquement au backend sur localhost:8000
- Les messages sont animés lors de leur apparition
- Un indicateur de saisie apparaît quand le bot "réfléchit"
- Les messages d'erreur s'affichent si le backend n'est pas disponible

---

Made with ❤️, Math 📐 and Code 💻 by Firas
