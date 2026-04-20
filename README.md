# AI Screen Assistant Backend

<p align="left">
  <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js-22%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img alt="Express 5.1.0" src="https://img.shields.io/badge/Express-5.1.0-black?style=for-the-badge&logo=express&logoColor=white" />
  <img alt="Axios 1.11.0" src="https://img.shields.io/badge/Axios-1.11.0-5a29e4?style=for-the-badge&logo=axios&logoColor=white" />
  <img alt="Cors 2.8.5" src="https://img.shields.io/badge/CORS-2.8.5-0f766e?style=for-the-badge" />
  <img alt="Dotenv 17.2.1" src="https://img.shields.io/badge/Dotenv-17.2.1-6b7280?style=for-the-badge" />
</p>

## Overview

This backend powers the AI Screen Assistant extension. It receives the visible page content from the browser extension, sends it to Groq's chat completions API, and returns a concise AI response to the frontend popup.

The service is intentionally small and focused:

- capture page content from the extension
- generate an answer or summary through Groq
- expose a simple health endpoint for deployment checks

## Architecture

### Request Flow

1. The extension popup requests page content from the content script.
2. The frontend sends `{ content, question }` to `POST /ai`.
3. The backend validates the payload.
4. The backend builds a prompt and forwards it to Groq.
5. The Groq response is returned to the extension UI as `{ result }`.

### Service Layout

- `GET /` - health check route for uptime and deployment verification
- `POST /ai` - main AI route that accepts page content and an optional question

### Runtime Pieces

- **Express** handles HTTP routing
- **CORS** allows the extension frontend to call the API
- **Axios** performs the Groq API request
- **dotenv** loads environment variables from `.env`

## Tech Stack

| Tool | Version | Purpose |
| --- | --- | --- |
| Node.js | 22+ | Runtime |
| Express | 5.1.0 | HTTP server |
| Axios | 1.11.0 | Groq API calls |
| CORS | 2.8.5 | Cross-origin access |
| dotenv | 17.2.1 | Environment config |

## Environment Variables

Create a `.env` file in this folder:

```bash
GROQ_API_KEY=your_key_here
GROQ_MODEL=llama-3.3-70b-versatile
PORT=5000
```

### Variable Notes

- `GROQ_API_KEY` is required.
- `GROQ_MODEL` is optional and defaults to `llama-3.3-70b-versatile`.
- `PORT` is optional locally. Render will inject its own port automatically.

## Local Development

```bash
npm install
npm run start
```

The server will start on the configured port, usually `http://localhost:5000`.

### Verify

- `GET /` should return a small JSON health response.
- `POST /ai` should accept JSON like:

```json
{
  "content": "page text here",
  "question": "What is this page about?"
}
```

## Render Deployment

This backend is ready to deploy on Render as a Node web service.

### Recommended Render settings

- **Name:** `ai-screen-assistant-backend`
- **Environment:** `Node`
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Auto Deploy:** `Yes`

### Environment Variables on Render

Set these in the Render dashboard:

- `GROQ_API_KEY` = your Groq API key
- `GROQ_MODEL` = `llama-3.3-70b-versatile` or your preferred model

You do not need to set `PORT` manually on Render.

## Notes

- The API is designed for the extension frontend, not public anonymous use.
- Keep your Groq API key private.
- After deployment, update the frontend API URL to your Render service URL instead of `localhost`.
