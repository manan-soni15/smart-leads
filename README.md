# Smart Leads CRM

A full-stack CRM (Customer Relationship Management) application built for internship assignment submission.

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control (Admin / Sales)

### Lead Management
- Create leads
- View all leads
- View lead details
- Update lead information
- Delete leads
- Search leads by name/email
- Filter by status and source
- Sort by latest/oldest
- Backend pagination
- CSV export

### Frontend
- React + TypeScript
- React Router
- React Hook Form
- Tailwind CSS
- Protected routes
- Loading states
- Error handling
- Debounced search

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Role-based middleware

### Docker Support
- Frontend Dockerfile
- Backend Dockerfile
- Docker Compose configuration

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form

### Backend
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

---

## Project Structure

```bash
smart leads/
├── src/
├── server/
│   ├── src/
│   ├── .env
│   ├── Dockerfile
├── Dockerfile
├── docker-compose.yml
├── package.json
```

---

## Local Setup Instructions

### 1. Clone repository

```bash
git clone <https://github.com/manan-soni15/smart-leads.git>
cd smart-leads
```

---

### 2. Frontend setup

Install dependencies:

```bash
npm install
```

Create frontend environment file:

```bash
cp .env.example .env
```

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

### 3. Backend setup

Move to backend:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create backend environment:

```bash
cp .env.example .env
```

Run backend:

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

## Docker Setup

Run entire project:

```bash
docker compose up --build
```

---

## API Documentation

### Authentication

#### Register User

**POST**

```bash
/api/auth/register
```

Request body:

```json
{
  "name": "Manan",
  "email": "manan@example.com",
  "password": "123456",
  "role": "Admin"
}
```

---

#### Login User

**POST**

```bash
/api/auth/login
```

Request:

```json
{
  "email": "manan@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "jwt_token",
  "user": {
    "id": "123",
    "name": "Manan",
    "email": "manan@example.com",
    "role": "Admin"
  }
}
```

---

### Leads

Requires:

```bash
Authorization: Bearer <token>
```

---

#### Get Leads

**GET**

```bash
/api/leads
```

Query params:

- search
- status
- source
- sort
- page

Example:

```bash
/api/leads?search=john&status=Qualified&page=1
```

---

#### Get Lead By ID

**GET**

```bash
/api/leads/:id
```

---

#### Create Lead

**POST**

```bash
/api/leads
```

Request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "status": "New",
  "source": "Website"
}
```

Admin only.

---

#### Update Lead

**PUT**

```bash
/api/leads/:id
```

Admin only.

---

#### Delete Lead

**DELETE**

```bash
/api/leads/:id
```

Admin only.

---

## Roles

### Admin
Can:
- Create leads
- Read leads
- Update leads
- Delete leads

### Sales
Can:
- View leads only

---

## Author

Manan
