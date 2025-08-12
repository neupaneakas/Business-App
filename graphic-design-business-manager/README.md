# Graphic Design Business Manager

## Quick start

### Backend
cd backend
npm install
cp .env.example .env # edit with your MONGODB_URI and JWT_SECRET
npm run dev

### Frontend
cd frontend
npm install
# set NEXT_PUBLIC_API_URL in .env.local if backend isn't localhost
npm run dev
