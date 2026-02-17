# MuscleMentor

Welcome to MuscleMentor, your personal AI-powered gym trainer. This app helps you browse exercises, track your progress, and get AI-driven advice for your workout questions.

## Features

- **Exercise Library**: Browse exercises for different muscle groups (Chest, Back, Legs, Shoulders, Arms).
- **AI Trainer**: Ask questions about exercises and get beginner-friendly advice from a Gemini-powered AI.
- **Progress Tracking**: Mark exercises as complete and add notes. Your progress is saved locally in your browser.
- **Dark/Light Mode**: Switch between themes for your comfort.

## Getting Started

Follow these instructions to get the project running on your local machine.

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation & Setup

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Set up your AI key:**

    This project uses Google's Gemini AI. To use the AI Trainer feature, you need to provide your own API key.

    - Create a file named `.env` in the root of the project.
    - Add your Google AI API key to the file:
      ```
      GOOGLE_API_KEY="YOUR_API_KEY_HERE"
      ```
    - You can get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.
