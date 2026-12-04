# PulseWorks AI
Full-stack role-based workspace task manager based on the supplied project specification.

## Stack
- React + Vite + React Router
- Tailwind CSS
- Node.js + Express REST API
- MongoDB + Mongoose
- JWT + bcrypt
- Multer attachment upload (PNG/JPG, max 5 MB)

## Requirements
Node.js 18+, MongoDB running locally or a MongoDB Atlas URI.

## Setup
1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and a strong `JWT_SECRET`.
2. From project root: `npm install`
3. Install server/client dependencies: `npm run install:all`
4. Start both: `npm run dev`
   - API: http://localhost:5001
   - UI: http://localhost:5173

## Create the first admin
Register normally in the UI. In MongoDB, update that user's role to `admin` (the role is intentionally not user-selectable during signup):
`db.users.updateOne({email:'your@email.com'},{$set:{role:'admin'}})`
Then log out and back in. Admin endpoints are protected on the server and return 403 for members.

## Notes
- The AI Summary and document Q&A are clearly marked demo/simulation features. They use task description and attachment metadata, not an external LLM or OCR. Plug in a provider/document extraction service to make them production AI.
- Uploaded files are stored in `server/uploads`; the folder is created automatically.
- `npm run dev` starts the API and Vite concurrently.
