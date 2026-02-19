# **App Name**: Vo আর্টিকেলReader

## Core Features:

- Article Scraping: Scrape article content (title, main image, paragraphs) from a user-provided URL using Cheerio in a Next.js API route.
- AI-Powered Text-to-Speech: Convert article paragraphs into natural-sounding speech using Firebase Genkit/Gemini via a Next.js API endpoint. Each paragraph will be sent to the AI to generate the appropriate speech sound file or buffer. When the user hits play, it is this buffer/sound file that will be played (instead of the robot voice used in the original version).
- API Key Management and Error Handling: Handle API key input for Genkit/Gemini to process edge cases.
- Modern UI with Tailwind CSS: Create a clean and modern user interface using Tailwind CSS, including an input field for URLs and a 'Process' button. This includes a nice-looking layout to display the scraped content.
- Audio Player: Implement a floating audio player with play, pause, and stop buttons.
- Paragraph Highlighting: Highlight the currently playing paragraph with a yellow background color to indicate reading progress.

## Style Guidelines:

- Primary color: Indigo (#4F46E5) to convey a sense of trust and intelligence, aligning with the AI reading assistant functionality. 
- Background color: Light gray (#F9FAFB), creating a clean and distraction-free reading environment.
- Accent color: Teal (#14B8A6) for interactive elements and highlights, providing visual interest.
- Body font: 'Inter', sans-serif, for readability and a modern aesthetic. Headline Font: 'Space Grotesk', sans-serif, to bring a tech-forward feel.
- Use simple, minimalist icons from a library like Remix Icon or Feather Icons for the audio player controls.
- Ensure a responsive layout that adapts to different screen sizes, with a focus on readability and user experience. Display the content of each paragraph in a readable manner, each separated cleanly on the page.
- Use subtle transitions and animations to provide feedback to user interactions (e.g., button presses, highlighting paragraphs).