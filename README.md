# Web AI Demo (Multimodal)

Web demo for multimodal AI: send questions with attachments (image or audio in English) and get answers via the Web AI API.

**What it does:** You attach an image or an audio file, type a question in the text area, and click submit. The app uses the browser’s Web AI API to answer based on your prompt and the attached media. You can adjust model parameters (temperature and top K) to control how focused or creative the responses are. All processing runs in the browser; no backend server is required.

## Prerequisites

- Browser with Web AI support (e.g. Chrome with the feature flag enabled)
- Node.js (to run the local server)

## Installation

```bash
npm ci
```

## Run

```bash
npm start
```

Starts a static server at `http://localhost:8080` (default `http-server` port). Open it in your browser.

## Structure

- `index.html` / `index.js` — entry point and orchestration
- `controllers/formController.js` — form handling
- `services/aiService.js` — Web AI integration
- `services/translationService.js` — translation
- `views/view.js` — UI updates
- `style.css` — styles
