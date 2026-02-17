# MuscleMentor - AI Gym Trainer

MuscleMentor is a comprehensive, AI-powered personal gym trainer application designed to help users browse exercises, track their workouts, and get expert advice. It's built with modern web technologies, fully responsive, and designed for easy customization. This app is a perfect starting point for a fitness application business.

## Features

- **Bottom Navigation**: Easy-to-use navigation for a mobile-first experience with smooth transitions.
- **AI Trainer**: Ask any fitness-related question and get instant, beginner-friendly advice from a Gemini-powered AI, delivered with a cool typewriter animation.
- **Exercise Library**: A rich library of exercises sorted by muscle group (Chest, Back, Legs, Shoulders, Arms). Each exercise includes:
    - High-quality placeholder image
    - Detailed description of the correct form
    - Recommended sets and repetitions
    - Ability to bookmark favorite exercises
- **Custom Workouts**: Users can create, edit, and delete their own custom exercises and workout routines with fluid add/remove animations.
- **Progress Dashboard**: Visualize your hard work with animated charts and stats:
    - Stats on total completed exercises.
    - A weekly progress chart showing workout frequency.
    - A breakdown of completed exercises by muscle group.
- **Internationalization (i18n)**: Supports multiple languages (English, Spanish, German, Portuguese, Arabic) with RTL support.
- **Local Data Storage**: All user data (progress, custom workouts, bookmarks, language preference) is saved in the browser's `localStorage`, making the app fast and offline-friendly. No database or backend required.
- **Theming**: Switch between beautiful dark and light modes.
- **Visual & Sound Effects**:
    - Subtle button clicks and notification sounds for a better user experience.
    - Settings to toggle animations and sounds on/off.
- **Responsive Design**: Looks and works great on both mobile devices and desktops.

## Getting Started

Follow these instructions to get the project running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm

### Installation & Setup

1.  **Install dependencies:**
    Open your terminal in the project root and run:
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

2.  **Set up your AI key (Optional):**

    The AI Trainer feature uses Google's Gemini AI. To enable it, you need to provide your own API key. If you don't provide a key, the rest of the app will still work perfectly.

    - Get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey).
    - Create a file named `.env` in the root of the project.
    - Add your Google AI API key to the file like this:
      ```
      GOOGLE_AI_KEY="YOUR_API_KEY_HERE"
      ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see your app in action. The page will auto-update as you make edits.

## Customization

This app was built to be easily customized and resold. Here's how to make it your own:

### Change App Name & Logo

1.  **App Name**: Change the `appName` value in the translation files located in `src/lib/locales/`. You should update this in all language files (e.g., `en.json`, `es.json`, etc.).
2.  **Logo**: The logo in the header is a `Dumbbell` icon from the `lucide-react` library. You can change it in `src/app/page.tsx`.
    - Find a new icon from [lucide.dev](https://lucide.dev/).
    - Replace `<Dumbbell ... />` with your chosen icon component.

### Modify Colors & Theme

The app's color scheme is controlled by CSS variables in `src/app/globals.css`.

- To change the primary color, accent color, background, etc., simply edit the HSL values in the `:root` (for light mode) and `.dark` (for dark mode) blocks.
- For example, to change the primary color to a shade of green:
  ```css
  :root {
    ...
    --primary: 142 76% 36%; /* New primary color */
    ...
  }
  ```

### Add or Edit Exercises

The built-in exercise library is internationalized and managed across two locations:

1.  **`src/lib/data.ts`**: This file defines the structure of the muscle groups and the `id` for each exercise.
    - To add a new exercise, add a new object with a unique `id` to the `exercises` array of the desired muscle group.
2.  **`src/lib/locales/*.json`**: These files contain the actual text (name, description, reps) for each exercise.
    - After adding a new exercise `id` in `data.ts`, you must add corresponding translation keys to each language file (e.g., `en.json`, `es.json`). For an exercise with `id: 'chest_6'`, you would add:
      ```json
      "exercises": {
        ...
        "chest_6_name": "New Chest Exercise",
        "chest_6_desc": "Description for the new exercise.",
        "chest_6_reps": "4 sets of 8 reps"
      }
      ```

### Add or Edit Languages

The app is set up for easy internationalization.

1.  **Create a new locale file**: In `src/lib/locales/`, create a new JSON file for your language (e.g., `fr.json`). Copy the contents of `en.json` and translate the values.
2.  **Register the new language**: Open `src/lib/i18n.tsx` and add your new language to the `locales` object and the `localeDetails` array.
    ```ts
    // src/lib/i18n.tsx
    import fr from './locales/fr.json'; // 1. Import the new file

    export const locales = { en, ar, pt, de, es, fr }; // 2. Add to locales object
    export const localeDetails = [
        // ... existing languages
        { id: 'fr', name: 'Français' }, // 3. Add details for the dropdown
    ];
    ```
The language will now be available in the Settings menu.

### Customizing Sounds and Animations

The app includes sound and visual effects that can be toggled in the **Settings** menu. You can easily customize these.

- **Animations**: Most animations are handled by the `framer-motion` library. You can find the animation variants and settings within each component (e.g., `src/app/page.tsx` for page transitions, `src/components/user-workouts.tsx` for list animations).
- **Sound Effects**: To change the sounds, replace the corresponding files in the `public/` directory. The app looks for the following files:
    - `public/click.mp3`: A short sound for button taps.
    - `public/success.mp3`: A positive sound for completing an action.
    - `public/notification.mp3`: A sound to indicate the AI has finished its response.

The app is now ready for you to customize, package, and sell!
