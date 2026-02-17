# MuscleMentor - AI Gym Trainer

MuscleMentor is a comprehensive, AI-powered personal gym trainer application designed to help users browse exercises, track their workouts, and get expert advice. It's built with modern web technologies, fully responsive, and designed for easy customization. This app is a perfect starting point for a fitness application business.

## Features

- **Bottom Navigation**: Easy-to-use navigation for a mobile-first experience.
- **AI Trainer**: Ask any fitness-related question and get instant, beginner-friendly advice from a Gemini-powered AI.
- **Exercise Library**: A rich library of exercises sorted by muscle group (Chest, Back, Legs, Shoulders, Arms). Each exercise includes:
    - High-quality placeholder image
    - Detailed description of the correct form
    - Recommended sets and repetitions
    - Ability to bookmark favorite exercises
- **Custom Workouts**: Users can create, edit, and delete their own custom exercises and workout routines.
- **Progress Dashboard**: Visualize your hard work with:
    - Stats on total completed exercises.
    - A weekly progress chart showing workout frequency.
    - A breakdown of completed exercises by muscle group.
- **Local Data Storage**: All user data (progress, custom workouts, bookmarks) is saved in the browser's `localStorage`, making the app fast and offline-friendly. No database or backend required.
- **Theming**: Switch between beautiful dark and light modes.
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

1.  **App Name**: Search for "MuscleMentor" throughout the project and replace it with your app's name. Key files to check are:
    - `src/app/layout.tsx` (for the page title metadata)
    - This `README.md` file.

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

The built-in exercise library is located in `src/lib/data.ts`.

- **To edit an exercise**: Find the exercise in the `muscleGroups` array and change its `name`, `description`, or `reps`.
- **To add a new exercise**: Add a new exercise object to the `exercises` array of the desired muscle group. Make sure to give it a unique `id`.
- **To change exercise images**:
    1. The images are managed in `src/lib/placeholder-images.json`.
    2. Add a new entry with a unique `id` that matches your new exercise `id`.
    3. Update the `imageUrl` to a new placeholder from `https://picsum.photos` or a direct link to your own hosted image.
    4. The `imageHint` is used for accessibility and AI tooling; provide one or two relevant keywords.

The app is now ready for you to customize, package, and sell!
