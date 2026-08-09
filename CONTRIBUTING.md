# Politique d'utilisation & Guide de contribution

> **English version below** — see [Usage Policy & Contribution Guide](#usage-policy--contribution-guide).

Merci de l'intérêt que vous portez à **Sister Rewind (Nadedja)**. Ce projet est à la fois un **cadeau personnel** et un **template ouvert** pour quiconque souhaite construire le même genre d'expérience pour un·e proche.

---

## 1. Politique d'utilisation

### 1.1 Licence

Le **code** est distribué sous **licence MIT** — voir [LICENSE](LICENSE). Vous pouvez :

- l'utiliser à des fins personnelles ou commerciales ;
- le forker pour créer votre propre « Rewind » ;
- l'intégrer à d'autres projets.

À condition de conserver la mention de copyright et le texte de la licence dans toute redistribution du code source.

### 1.2 Ce que la MIT NE couvre PAS

Ce projet contient des **éléments personnels non couverts** par la licence MIT :

- 📸 **Photos personnelles** dans `public/media/` — propriété de leurs sujets, pas réutilisables ;
- ✍️ **Contenus rédigés** (stats, punchlines, quiz) — inside jokes propres à ma sœur ;
- 🎵 **Bande-son** éventuelle — soumise aux droits d'auteur de son créateur.

**Avant de forker publiquement** : retirez ces éléments et remplacez-les par vos propres contenus.

### 1.3 Usage attendu

- **Usage éthique** : ne pas utiliser ce projet pour harceler, moquer ou diffamer quelqu'un — le format « rétrospective personnelle » suppose un consentement affectueux de la personne visée.
- **Respect du contenu personnel** : ne pas copier / republier les photos et textes personnels contenus dans `public/media/` ou `src/data/`.

### 1.4 Absence de garantie

Le logiciel est fourni **« tel quel »**, sans garantie d'aucune sorte.

### 1.5 Signalement de vulnérabilité

Pour tout problème de sécurité, contactez directement l'auteur — **ne créez pas d'issue publique**.

---

## 2. Guide de contribution

Contributions bienvenues sur la **partie code** (moteur de slides, mini-jeux, accessibilité, performances). Les contributions sur le **contenu personnel** ne sont pas acceptées.

### 2.1 Avant de commencer

- **Ouvrez une issue** pour toute modification importante.
- Distinguez clairement dans le titre : `[engine]` (moteur de slides), `[game]` (mini-jeux), `[a11y]`, `[perf]`, `[docs]`.

### 2.2 Workflow

1. **Forkez** le dépôt.
2. Créez une **branche dédiée** :
   ```bash
   git checkout -b feat/nom-court
   ```
3. **Committez** avec des messages clairs à l'impératif :
   ```
   feat(game): ajoute un mode « associer photo à un souvenir »
   fix(engine): corrige la transition entre StatSlide et ChartSlide
   docs: complète la section « rendre le projet tien »
   ```
4. **Poussez** votre branche et **ouvrez une pull request** vers `main`.
5. Décrivez le **contexte**, la **motivation** et la **façon de tester** dans la PR.

### 2.3 Style de code

- **React 19** — composants fonctionnels + hooks.
- **Framer Motion** pour toute animation nouvelle.
- **Recharts** pour les graphiques (pas de nouvelle librairie chart sans discussion).
- Respectez la palette et les typographies existantes (Outfit + Space Grotesk).
- **Mobile-first** — chaque nouveau slide/jeu doit être testé sur un viewport 375 × 812.

### 2.4 Idées de contributions bienvenues

- ♿ Accessibilité (ARIA, contraste, navigation clavier, alternative aux sons)
- 🎮 Nouveaux types de mini-jeux
- ⚡ Performance (lazy-loading des images, splitting du bundle)
- 🌍 Internationalisation du moteur
- 🎨 Nouveaux types de slides (vidéo, gif, timeline)

### 2.5 Code de conduite

**Respect mutuel.** Aucune forme de harcèlement, discrimination ou attaque personnelle ne sera tolérée dans les issues, les PR ou les discussions. Les retours doivent porter sur le code, jamais sur les personnes.

### 2.6 Contact

- **Auteur** : Béni Uwayo — [@ubf-hunter](https://github.com/ubf-hunter)
- **Issues** : [github.com/ubf-hunter/Nadedja/issues](https://github.com/ubf-hunter/Nadedja/issues)

---

# Usage Policy & Contribution Guide

Thanks for your interest in **Sister Rewind (Nadedja)**. This project is both a **personal gift** and an **open template** for anyone wishing to build the same kind of experience for a loved one.

---

## 1. Usage Policy

### 1.1 License

The **code** is distributed under the **MIT License** — see [LICENSE](LICENSE). You may:

- use it for personal or commercial purposes;
- fork it to create your own "Rewind";
- integrate it into other projects.

Provided you keep the copyright notice and license text in any source code redistribution.

### 1.2 What MIT does NOT cover

This project contains **personal elements not covered** by the MIT license:

- 📸 **Personal photos** in `public/media/` — property of their subjects, not reusable;
- ✍️ **Written content** (stats, punchlines, quizzes) — inside jokes specific to my sister;
- 🎵 Any **soundtrack** — subject to the copyright of its creator.

**Before forking publicly**: remove these elements and replace them with your own.

### 1.3 Expected use

- **Ethical use**: do not use this project to harass, mock or defame anyone — the "personal retrospective" format assumes affectionate consent from the person featured.
- **Respect for personal content**: do not copy / republish the personal photos and texts contained in `public/media/` or `src/data/`.

### 1.4 No warranty

The software is provided **"as is"**, without warranty of any kind.

### 1.5 Reporting a vulnerability

For any security issue, contact the author directly — **do not open a public issue**.

---

## 2. Contribution Guide

Contributions are welcome on the **code side** (slide engine, mini-games, accessibility, performance). Contributions on **personal content** are not accepted.

### 2.1 Before you start

- **Open an issue** for any significant modification.
- Clearly distinguish in the title: `[engine]` (slide engine), `[game]` (mini-games), `[a11y]`, `[perf]`, `[docs]`.

### 2.2 Workflow

1. **Fork** the repository.
2. Create a **dedicated branch**:
   ```bash
   git checkout -b feat/short-name
   ```
3. **Commit** with clear, imperative messages:
   ```
   feat(game): add a "match photo to memory" mode
   fix(engine): correct transition between StatSlide and ChartSlide
   docs: complete the "make it yours" section
   ```
4. **Push** your branch and **open a pull request** to `main`.
5. Describe the **context**, **motivation** and **how to test** in the PR.

### 2.3 Code style

- **React 19** — functional components + hooks.
- **Framer Motion** for any new animation.
- **Recharts** for charts (no new chart library without discussion).
- Respect the existing palette and typography (Outfit + Space Grotesk).
- **Mobile-first** — every new slide/game must be tested on a 375 × 812 viewport.

### 2.4 Welcome contribution ideas

- ♿ Accessibility (ARIA, contrast, keyboard navigation, alternatives to sound)
- 🎮 New mini-game types
- ⚡ Performance (image lazy-loading, bundle splitting)
- 🌍 Engine internationalization
- 🎨 New slide types (video, gif, timeline)

### 2.5 Code of conduct

**Mutual respect.** No form of harassment, discrimination or personal attack will be tolerated in issues, PRs or discussions. Feedback must be about the code, never about individuals.

### 2.6 Contact

- **Author**: Béni Uwayo — [@ubf-hunter](https://github.com/ubf-hunter)
- **Issues**: [github.com/ubf-hunter/Nadedja/issues](https://github.com/ubf-hunter/Nadedja/issues)
