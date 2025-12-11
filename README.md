# Cognos - Your AI-Powered Mind Companion

The Cognos project is an AI-enhanced, commercializable web application designed to promote mental wellness through a balanced mix of cognitive stimulation and stress relief. Developed in the domains of Mental Health Technology, Human-Computer Interaction, and Generative AI, Cognos has the objective of supporting both cognitive skill development and emotional well-being through gamification and calming media experiences.

The platform offers two core modules: "Mind Games," featuring logic-based challenges like Chess Puzzles, Sudoku, and Word Connect with a real-time leaderboard, and "Stress Relief," which provides tools such as Yoga Breathing guides, a Poem Reader, soothing music, and daily affirmations. Powered by Google’s Gemini model, it also includes an AI Image Creator and AI-MIGO, an empathetic conversational AI companion.

Built using Next.js, React, and TypeScript with Tailwind CSS and Framer Motion for UI, Cognos ensures a fast, secure, and interactive user experience with Firebase-based OAuth login.

## Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/cognos.git
    cd cognos
    ```

2.  **Install dependencies:**
    You'll need Node.js v20.x or higher.
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Google AI API Key.
    ```
    GOOGLE_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) in your browser to see the application.

## Core Features in Detail

### Mind Games Module
This module is designed to sharpen the user's cognitive abilities through engaging and progressively challenging games. A real-time leaderboard fosters a sense of achievement and community.
- **Chess Puzzles:** A collection of tactical scenarios to improve strategic thinking and problem-solving skills.
- **Sudoku:** The classic number puzzle that enhances logical reasoning and concentration.
- **Word Connect:** A word-finding game that challenges vocabulary and pattern recognition.
- **Crack the Pin:** A logic-based deduction game where users decipher a secret code based on a series of hints.
- **Code Master:** A unique set of challenges testing programming logic through error-spotting and code-completion puzzles.

### Stress Relief Module
This module offers a sanctuary for users to unwind, practice mindfulness, and express their creativity.
- **Yoga Breathing (Pranayama):** Guided instructions for various breathing exercises designed to calm the nervous system and reduce anxiety.
- **Poem Reading:** A curated collection of poems to provide moments of quiet reflection and emotional resonance.
- **Soothing Music:** An integrated music player with a selection of ambient and calming tracks for relaxation or focus.
- **Words of Affirmation:** A collection of positive statements to boost self-esteem and foster a positive mindset.
- **AI Image Creator:** A generative AI tool that allows users to transform their textual ideas into unique visual art, providing a powerful creative outlet.
- **AI-MIGO (AI Chat Friend):** An empathetic conversational AI, powered by Google's Gemini model. It's designed to be a non-judgmental listener, providing a safe space for users to express their feelings.

## Technology Stack

The technology stack was meticulously chosen to build a modern, scalable, and performant application with a rich user experience.
- **Framework:** **Next.js (App Router)** with **React** and **TypeScript** was used to create a full-stack, server-rendered application. This architecture ensures optimal performance, SEO-friendliness, and a robust, type-safe codebase.
- **Backend & Database:** **Firebase** serves as the primary backend.
    - **Firebase Authentication** provides a secure and easy-to-implement login system, supporting both social (Google, Facebook) and traditional email/password methods.
    - **Firestore** is used as the NoSQL database. Its real-time capabilities are crucial for instantly updating the **Live Leaderboard** as users earn points.
- **Generative AI:** **Google's Genkit** framework, integrated with the **Gemini model**, powers the AI features. Genkit provides a structured way to define complex AI flows, manage prompts, and handle I/O with Zod schemas, which was essential for creating the sophisticated logic behind the AI Chat Friend and Image Creator.
- **UI & Styling:**
    - **ShadCN UI** was used for its library of beautifully designed, accessible, and composable React components.
    - **Tailwind CSS** provides the utility-first styling foundation, enabling rapid and consistent UI development.
    - **Framer Motion** was integrated to add fluid animations and page transitions, enhancing the overall user experience.
- **Iconography:** **Lucide React** was used for its comprehensive library of clean, lightweight, and consistent icons.

## License

This project is open source and licensed under the **MIT License**. See the [LICENSE](LICENSE) file for more details.
