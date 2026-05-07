# Zorex AI Assistant

Zorex AI Assistant is a modern, responsive AI chat application built with React, Tailwind CSS, and the Google Gemini API. It allows users to ask questions, receive short AI-generated answers, and view recent searches through a clean SaaS-style interface.

## Features

- AI-powered question answering
- Modern SaaS-style dark UI
- Responsive layout for desktop and mobile
- Sidebar with recent searches
- Chat-style question and answer layout
- Local storage support for chat history
- Mobile sidebar with overlay
- Enter key support for sending questions

## Tech Stack

- React
- Vite
- Tailwind CSS
- Google Gemini API
- Local Storage

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/zorex-ai-assistant.git
cd zorex-ai-assistant

Install dependencies:

npm install

Install Gemini SDK:

npm install @google/genai

Start the development server:

npm run dev
Environment Variables

Create a .env file in the root folder and add your Gemini API key:

VITE_GEMINI_API_KEY=your_api_key_here

Usage:

Type your question in the input box and press Enter or click the Search button. The app will generate a short AI answer and save your recent searches and chat history in local storage.

Project Structure
src/
├── App.jsx
├── App.css
├── main.jsx
└── index.css
Future Improvements
Add loading animation while generating answers
Add delete option for chat history
Add new chat button
Add markdown formatting for AI responses
Add user authentication
Add voice input support
License

This project is open source and available under the MIT License.