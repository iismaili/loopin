# Loopin 🧠

I built **Loopin** because I needed a fast, offline, and reliable flashcard app that doesn't rely on cloud subscriptions or outdated interfaces. While apps like Anki are great, I wanted something with a modern UI, native Markdown/LaTeX support out of the box, and the newer FSRS algorithm instead of the traditional SM-2. 

Loopin is a complete React/Vite application that runs entirely locally. Everything is stored on your device using IndexedDB, meaning zero latency and complete data privacy. It also compiles natively to Android via Capacitor.

## Why Loopin?

* **FSRS Algorithm Built-in:** Instead of relying on the legacy SM-2 algorithm, Loopin integrates `ts-fsrs` to schedule reviews. It calculates optimal retention rates, meaning you study less but remember more over time.
* **Algorithm Override (Custom Intervals):** Sometimes you don't need a complex algorithm for a simple deck. You can completely toggle off FSRS in the settings and use custom static intervals (e.g., Hard = 1 day, Good = 3 days, Easy = 7 days).
* **Burnout Prevention (Daily Limits):** When you import a deck of 5000 words, it's easy to get overwhelmed. Loopin lets you set strict daily limits on "New Cards" and "Reviews" so you only study what you can realistically handle each day.
* **Privacy & Offline First:** There is no backend server. No login required. All your decks, cards, and study statistics are saved locally in your browser/device using IndexedDB (via Dexie.js).
* **Multi-Language Support:** A custom-built reactive i18n system supports English, Turkish, and Spanish out of the box. Switch languages instantly from the settings.
* **Rich Content:** Native support for Markdown and LaTeX (`rehype-katex`). Write complex math formulas or format code blocks easily right on the flashcard.
* **Bulk Imports:** Easily import massive decks using CSV or Excel files. 

## Technical Architecture

I decided to go with a pure frontend stack to keep the project extremely light and fast:
- **Core Framework:** React 19 + Vite
- **Database:** `dexie` and `dexie-react-hooks` for reactive IndexedDB state management.
- **Styling:** Vanilla CSS using a custom CSS-variable theming engine for instant Light/Dark mode toggling.
- **Mobile Packaging:** Capacitor 8. The web build is wrapped natively for Android.

## Setup & Local Development

To run this project locally, you just need Node.js.

1. Clone the repository and install dependencies:
```bash
git clone https://github.com/your-username/Loopin.git
cd Loopin
npm install
```

2. Start the Vite dev server:
```bash
npm run dev
```

## Compiling for Android

Since the project uses Capacitor, turning it into an Android app is straightforward. 
Make sure you have Android Studio installed.

1. Build the production web assets:
```bash
npm run build
```
2. Sync the `/dist` folder to the Android project:
```bash
npx cap sync android
```
3. Build the APK from the command line (or open it in Android Studio):
```bash
cd android
./gradlew assembleDebug
```
The compiled APK will be waiting for you in `android/app/build/outputs/apk/debug/app-debug.apk`.
