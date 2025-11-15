# Session Cookie Authentication

Express.js + MongoDB + bcrypt session-based authentication with cookie management.

## Features
- User registration with bcrypt password hashing
- Session-based login with HTTP-only secure cookies
- Remember me functionality (extended session)
- Protected routes with middleware
- MongoDB session persistence (connect-mongo)
- Logout with session destruction

## Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- bcrypt (password hashing)
- express-session + connect-mongo
- cookie-parser

## Installation
```bash
npm install
```

## Environment Variables (.env)
```
MONGO_URI=mongodb://username:password@localhost:27017/authdb
SESSION_SECRET=your_secret_key
PORT=3000
NODE_ENV=development
```

## API Endpoints
- `POST /SignUp` - Register new user
- `POST /login` - Login with remember me option
- `POST /logout` - Logout
- `GET /profile` - Get user profile (protected)

## Usage
```bash
npm run dev
```

## License
MIT