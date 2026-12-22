# Moodify — Feel The Mood 🎵🤖

Moodify is a production-style full-stack music discovery app that detects a user's mood from text, emoji, voice, image, or live facial expression and recommends music through the official YouTube Data API.

## Stack

- React + Vite
- Tailwind CSS
- React Router
- Axios
- Framer Motion
- Lucide React
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Web Speech API
- face-api.js for browser-side expression detection
- Official YouTube Data API v3

## Features

- Email/password authentication
- Protected dashboard
- Rule-based mood detection with a replaceable `MoodDetectionService`
- Emoji and quick mood selection
- Browser SpeechRecognition
- Local image expression analysis
- Local webcam expression analysis
- YouTube search through the backend only
- Embedded YouTube player / Open on YouTube fallback
- Favorites and mood history in MongoDB
- User music preferences
- Responsive dark AI/music UI
- Rate limiting, helmet, CORS, validation, safe errors

## Project structure

```text
Moodify/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── ...
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
└── README.md
```

## 1. Requirements

Install Node.js 18+ and MongoDB (local or MongoDB Atlas).

## 2. Environment variables

Copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/moodify
JWT_SECRET=replace_with_a_long_random_secret
YOUTUBE_API_KEY=your_youtube_data_api_v3_key
CLIENT_URL=http://localhost:5173
```

Never put `YOUTUBE_API_KEY`, `JWT_SECRET`, or `MONGODB_URI` in the React client.

## 3. YouTube Data API

1. Open Google Cloud Console.
2. Create/select a project.
3. Enable **YouTube Data API v3**.
4. Create an API key.
5. Put it in `server/.env` as `YOUTUBE_API_KEY`.

Moodify uses the official Data API for search and does not scrape YouTube or YouTube Music.

## 4. Install

From the project root:

```bash
npm install
npm run install:all
```

## 5. Run

```bash
npm run dev
```

Client: http://localhost:5173  
API: http://localhost:5000  
Health check: http://localhost:5000/api/health

You can also run separately:

```bash
npm run server
npm run client
```

## 6. MongoDB

For local MongoDB, start MongoDB and use:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/moodify
```

For Atlas, paste the Atlas connection string instead.

## 7. Facial expression detection

The browser loads face-api.js models from its public model repository. Webcam frames and uploaded images are processed client-side; raw webcam footage is not sent to the Moodify server.

For camera access, use `localhost` during development or HTTPS in production.

## 8. API routes

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Mood
- `POST /api/mood/detect`
- `POST /api/mood/history`

### Music
- `GET /api/music/search?mood=happy&language=Hindi&genre=Bollywood&energy=High`

### Favorites
- `GET /api/favorites`
- `POST /api/favorites`
- `DELETE /api/favorites/:videoId`

### History
- `GET /api/history`

### User
- `GET /api/users/me`
- `PATCH /api/users/me`

## 9. Production build

```bash
npm run build --prefix client
```

Serve the generated client from a static host and deploy the Express API separately. Set `CLIENT_URL` to the production frontend origin.

## Known limitations

- Facial emotion recognition is an estimate, not a medical or psychological assessment.
- Browser SpeechRecognition support varies by browser.
- Some YouTube videos may disable embedding; Moodify provides an Open on YouTube fallback.
- YouTube API quotas are controlled by Google.
- face-api.js model loading requires network access unless you self-host the model files.
- Image/webcam processing is intentionally local and does not persist raw images.

## Future improvements

- User-trained recommendation ranking
- More advanced local/remote AI providers
- Playlist generation
- Better semantic mood embeddings
- PWA/offline support
- Self-hosted face models
