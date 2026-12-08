# ShotLink

ShotLink is a RESTful URL Shortener API built with Node.js, Express.js, MongoDB Atlas, Mongoose, and JWT authentication. It allows users to create accounts, generate unique short links, manage and update their URLs, redirect visitors to destination links, and track click analytics.

## Project Overview

- **Project Name:** ShotLink
- **Author:** Daniel Chukwuebuka Mgbechi
- **GitHub Username:** daniskhilz
- **Track:** Backend
- **Project Status:** Completed / Ready for Review

## Problem Statement

Long URLs are bulky to share, copy, and track across messages, social media, and campaigns. ShotLink solves this by turning long URLs into compact, shareable short codes while giving authenticated users ownership control and basic click tracking over the links they create.

## Project Objectives

- Build a clean, layered RESTful backend API using Node.js, Express.js, and MongoDB Atlas.
- Implement secure user authentication and route protection with bcrypt password hashing and JWT.
- Support full URL lifecycle management, public redirection, and click analytics.

## Features

- User registration and login with password hashing (`bcryptjs`) and JWT tokens.
- JWT authentication middleware protecting URL management routes.
- Unique short-code generation and link shortening (`POST /api/urls`).
- Public link redirection (`GET /:code`) with automatic click counting and last-clicked timestamp tracking.
- Retrieve all URLs belonging to the authenticated user or inspect a single URL (`GET /api/urls`, `GET /api/urls/:id`).
- Update and delete shortened URLs with ownership checks (`PUT /api/urls/:id`, `PATCH /api/urls/:id`, `DELETE /api/urls/:id`).
- Request payload validation using Zod (`src/validators/shotlink.validator.js`).
- Basic click analytics per shortened URL (`GET /api/urls/:id/analytics`).

## Technologies and Tools

- **Programming Language:** JavaScript
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Validation:** Zod
- **Authentication:** JSON Web Tokens (JWT) and bcryptjs
- **Security:** Helmet
- **Version Control:** Git and GitHub
- **API Testing:** Postman

## Project Structure

```text
shotlink/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── url.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   ├── url.model.js
│   │   └── user.model.js
│   ├── routes/
│   │   ├── auth.route.js
│   │   ├── redirect.route.js
│   │   └── url.route.js
│   ├── services/
│   │   ├── auth.service.js
│   │   └── url.service.js
│   ├── utils/
│   │   └── generateCode.js
│   ├── validators/
│   │   └── shotlink.validator.js
│   └── app.js
├── .env.example
├── .gitignore
├── index.js
├── package-lock.json
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/GDG-Bootcamp-26/backend-daniskhilz-shotlink.git
```

### 2. Navigate into the project

```bash
cd shotlink
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root based on `.env.example` and fill in your MongoDB Atlas URI and JWT secret.

### 5. Start the application

```bash
npm run dev
```

## Environment Variables

| Variable       | Description                                       |
| -------------- | ------------------------------------------------- |
| PORT           | Port the Express server listens on (e.g., `5000`) |
| MONGO_URI      | MongoDB Atlas connection string                   |
| JWT_SECRET     | Secret key used to sign and verify JWT tokens     |
| JWT_EXPIRES_IN | Token expiration window (e.g., `7d`)              |

## API Documentation

Base URL (local): `http://localhost:5000`

| Method | Endpoint                  | Auth Required | Description                                            |
| ------ | ------------------------- | ------------- | ------------------------------------------------------ |
| POST   | `/api/auth/register`      | No            | Register a new user account                            |
| POST   | `/api/auth/login`         | No            | Authenticate a user and return a JWT token             |
| POST   | `/api/urls`               | Bearer JWT    | Create a new shortened URL                             |
| GET    | `/api/urls`               | Bearer JWT    | Get all shortened URLs for the logged-in user          |
| GET    | `/api/urls/:id`           | Bearer JWT    | Get details for a specific shortened URL               |
| PUT    | `/api/urls/:id`           | Bearer JWT    | Replace a shortened URL's target link                  |
| PATCH  | `/api/urls/:id`           | Bearer JWT    | Update a shortened URL's target link                   |
| DELETE | `/api/urls/:id`           | Bearer JWT    | Delete a shortened URL owned by the user               |
| GET    | `/api/urls/:id/analytics` | Bearer JWT    | View click count and last-clicked info for a URL       |
| GET    | `/:code`                  | No            | Redirect to the original URL and increment click count |

### Example Requests and Responses

**Register (`POST /api/auth/register`)**

```json
{
  "name": "Daniel Mgbechi",
  "email": "daniel@example.com",
  "password": "Password123"
}
```

**Login (`POST /api/auth/login`)**

```json
{
  "email": "daniel@example.com",
  "password": "Password123"
}
```

**Create Short URL (`POST /api/urls`)**
Header: `Authorization: Bearer <your_jwt_token>`

```json
{
  "originalUrl": "https://example.com/very/long/destination/path"
}
```

## Deployment

- **Live API URL:** Add your deployed base URL here once live (e.g., `https://your-shotlink-api.onrender.com`)
- Make sure `PORT`, `MONGO_URI`, `JWT_SECRET`, and `JWT_EXPIRES_IN` are configured in your hosting provider's environment settings and that MongoDB Atlas allows connections from your deployment host.

## Screenshots / API Examples

All endpoints were tested in Postman covering user registration, login, Bearer token authorization, URL CRUD, cross-user ownership protection, redirects (`302`), and click analytics.

## Future Improvements

- Custom short aliases / vanity slugs
- QR code generation for shortened links
- Deeper analytics (referrer tracking, device/browser breakdown, and daily click history)
- Rate limiting on public and authentication endpoints

## Contributions

Feedback and suggestions from bootcamp mentors and peers are welcome. Open an issue or reach out via the GDG LASU Backend Development Track channel.

## Author

**Daniel Chukwuebuka Mgbechi**

- GitHub: [@daniskhilz](https://github.com/daniskhilz)
- Project Repository: <https://github.com/GDG-Bootcamp-26/backend-daniskhilz-shotlink.git>

## License

MIT
