# Nova AI — Full-Stack AI Chat Application

Nova AI is a full-stack AI assistant that allows users to interact with an AI model, manage conversations, and access their chat history through a responsive web interface.

## Live Demo

🌐 [ Nova AI](https://nova-ai-chatbot2026.vercel.app/)

## Features

- **AI-powered conversations** using the OpenRouter API.
- **Anonymous visitor identification** without requiring account registration or login.
- **Persistent chat history** stored in PostgreSQL.
- **Visitor-based chat isolation** to keep separate browser visitors' conversations separate.
- **Conversation management** - retrieve and delete chat conversations.
- Voice input and text-to-speech.
- File and image attachments.
- Dark and light mode.
- Responsive design for desktop and mobile devices.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | Neon PostgreSQL |
| Database Driver | node-postgres (pg) |
| AI Integration | OpenRouter API |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git, GitHub |

## Architecture

- **Frontend:** React application deployed on Vercel.
- **Backend:** Express.js REST API deployed on Render.
- **Database:** Neon-hosted PostgreSQL for persistent conversation storage.
- **AI:** OpenRouter API for AI-generated responses.

## Key Implementation Details

- Implemented anonymous visitor identification using unique visitor IDs.
- Built REST API endpoints for sending messages and managing conversations.
- Designed database queries to associate conversations with their respective visitor IDs.
- Implemented persistent storage so conversations remain available after browser refreshes.
- Configured environment variables for production database connectivity.
- Deployed and tested the application across Vercel, Render, and Neon PostgreSQL.

## Deployment

- Frontend: [Vercel](https://nova-ai-chatbot2026.vercel.app/)
- Backend: [Render](https://nova-ai-assistant-backend.onrender.com)


