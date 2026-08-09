<div align="center">

# 💜 Sister Rewind — Nadedja

**Un « Spotify Wrapped » personnalisé, offert en cadeau à ma sœur.**
**A personalized "Spotify Wrapped" — built as a gift for my sister.**

[![Licence : MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-EC4899.svg)](https://motion.dev/)
[![Live](https://img.shields.io/badge/live-nadedja.vercel.app-black.svg)](https://nadedja.vercel.app)

🇫🇷 **Français** · [🇬🇧 English](#-english)

</div>

---

## 🇫🇷 À propos

**Sister Rewind 2026** est une **expérience web interactive**, pensée mobile-first, offerte à ma sœur en guise de cadeau — une déclinaison affectueuse du concept de rétrospective annuelle à la « Spotify Wrapped », mais entièrement personnelle : photos, statistiques inventées, chiffres tendres, mini-jeux, punchlines internes.

Le projet est **volontairement public** parce qu'il peut servir de **modèle** à qui voudrait faire pareil pour un·e proche.

🌐 **Voir la version en ligne : [nadedja.vercel.app](https://nadedja.vercel.app)** *(le contenu affiché est personnel — le code, lui, est réutilisable)*

## ✨ Ce que ça contient

- 🎬 **Slides séquentielles** — intro, photos, stats, transitions, final
- 📊 **Graphiques Recharts** — pie chart, bar chart, area chart avec animations
- 🎮 **Trois mini-jeux** — memory (paires de photos), quiz (questions à choix), vrai/faux
- 🎉 **Confettis** — react-canvas-confetti pour les moments culminants
- 🎨 **Motion & swipe** — framer-motion + Swiper pour un flow fluide
- 🔊 **Audio ambiant** — bande-son optionnelle activable via un bouton
- 📱 **Mobile-first** — pensée d'abord pour un swipe vertical au téléphone

## 🛠️ Stack technique

| Outil | Rôle |
|---|---|
| **React 19** | UI |
| **Vite 7** | Bundler, dev server |
| **Framer Motion 12** | Animations et transitions |
| **Recharts** | Graphiques |
| **Swiper** | Défilement horizontal / navigation entre jeux |
| **react-canvas-confetti** | Effets festifs |
| **lucide-react** | Icônes |
| **@fontsource/outfit + space-grotesk** | Typographies |

## 🚀 Lancer en local

```bash
git clone https://github.com/ubf-hunter/Nadedja.git
cd Nadedja
npm install
npm run dev            # http://localhost:5173
```

Autres commandes :

```bash
npm run build          # bundle production dans dist/
npm run preview        # servir le bundle production
npm run lint           # ESLint
```

## 🗂️ Structure

```
Nadedja/
├── public/                    # médias (photos, audio, etc.)
├── src/
│   ├── App.jsx                # entrée : Providers + Slides
│   ├── components/
│   │   ├── layout/            # SlideContainer, ProgressBar, AudioToggle
│   │   ├── slides/            # Intro, Photo, Stat, Chart, Quiz, Memory…
│   │   ├── games/             # MemoryGame, QuizGame, TrueFalseGame, GameResult
│   │   ├── charts/            # composants Recharts personnalisés
│   │   └── effects/           # confettis, particules
│   ├── context/               # AppContext, SoundContext
│   ├── data/                  # slides.js, stats.js, quiz.js, memory.js, trueFalse.js
│   ├── hooks/                 # hooks custom
│   └── utils/                 # helpers
└── index.html                 # HTML racine (Vite)
```

## 🎨 Rendre le projet **tien**

Si tu veux forker Sister Rewind pour l'offrir à quelqu'un :

1. Fork ce dépôt.
2. Remplace le contenu de `src/data/*.js` par tes propres slides, stats, quiz.
3. Remplace les photos dans `public/media/`.
4. Ajuste les couleurs et typographies dans les styles.
5. Déploie sur Vercel (gratuit) — le lien devient ton cadeau.

C'est un **template affectueux**, pas juste un template technique.

## 🤝 Contribuer

Ce dépôt est personnel dans son contenu, mais **le code est ouvert**. Améliorations du moteur de slides, nouveaux types de mini-jeux, accessibilité, performances : bienvenus.

Le processus est décrit dans [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 Licence

**Code** sous licence **MIT** — voir [LICENSE](LICENSE).

> ⚠️ La licence MIT couvre le **code** de l'expérience.
> Elle **ne couvre pas** :
> - les **photos personnelles** dans `public/media/` ;
> - les **contenus rédigés** (stats, punchlines, quiz) qui sont propres à ma sœur.
>
> Retirez-les et remplacez-les par vos propres contenus avant tout fork public.

---

## 🇬🇧 English

### About

**Sister Rewind 2026** is a **mobile-first interactive web experience** offered to my sister as a gift — an affectionate take on the "Spotify Wrapped" year-in-review format, but fully personal: photos, invented stats, tender numbers, mini-games, inside jokes.

The project is **deliberately public** because it can serve as a **template** for anyone who wants to do the same for a loved one.

🌐 **See the live version: [nadedja.vercel.app](https://nadedja.vercel.app)** *(the displayed content is personal — the code itself is reusable)*

### What's inside

- 🎬 **Sequential slides** — intro, photos, stats, transitions, final
- 📊 **Recharts graphs** — pie, bar, area charts with animations
- 🎮 **Three mini-games** — memory (photo pairs), quiz (multiple choice), true/false
- 🎉 **Confetti** — react-canvas-confetti for peak moments
- 🎨 **Motion & swipe** — framer-motion + Swiper for a fluid flow
- 🔊 **Ambient audio** — optional soundtrack toggled via a button
- 📱 **Mobile-first** — designed for vertical phone swipes

### Tech stack

| Tool | Role |
|---|---|
| **React 19** | UI |
| **Vite 7** | Bundler, dev server |
| **Framer Motion 12** | Animations and transitions |
| **Recharts** | Charts |
| **Swiper** | Horizontal scrolling / game navigation |
| **react-canvas-confetti** | Festive effects |
| **lucide-react** | Icons |
| **@fontsource/outfit + space-grotesk** | Typography |

### Run locally

```bash
git clone https://github.com/ubf-hunter/Nadedja.git
cd Nadedja
npm install
npm run dev            # http://localhost:5173
```

Other commands:

```bash
npm run build          # production bundle in dist/
npm run preview        # serve the production bundle
npm run lint           # ESLint
```

### Make the project **yours**

If you want to fork Sister Rewind to gift it to someone:

1. Fork this repository.
2. Replace the content of `src/data/*.js` with your own slides, stats, quizzes.
3. Replace the photos in `public/media/`.
4. Adjust the colors and typography in the styles.
5. Deploy to Vercel (free) — the link becomes your gift.

It's an **affectionate template**, not just a technical one.

### Contributing

This repository is personal in content, but **the code is open**. Improvements to the slide engine, new mini-game types, accessibility, performance: welcome.

The process is described in [CONTRIBUTING.md](CONTRIBUTING.md).

### License

**Code** under the **MIT License** — see [LICENSE](LICENSE).

> ⚠️ The MIT license covers the **code** of the experience.
> It **does not cover**:
> - the **personal photos** in `public/media/`;
> - the **written content** (stats, punchlines, quizzes) which is specific to my sister.
>
> Remove and replace them with your own content before any public fork.

---

<div align="center">

Made with 💜 by **Béni Uwayo** for his sister **Nadège** · [@ubf-hunter](https://github.com/ubf-hunter)

</div>
