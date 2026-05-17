# Smart Leads CRM API Documentation

Base URL:

```bash
http://localhost:5000/api
```

---

# Authentication

## Register User

### Endpoint

```bash
POST /auth/register
```

### Description
Creates a new user account.

### Request Body

```json
{
  "name": "Manan",
  "email": "manan@example.com",
  "password": "123456",
  "role": "Admin"
}
```

### Success Response

```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "abc123",
    "name": "Manan",
    "email": "manan@example.com",
    "role": "Admin"
  }
}
```

---

## Login User

### Endpoint

```bash
POST /auth/login
```

### Description
Authenticates user and returns JWT token.

### Request Body

```json
{
  "email": "manan@example.com",
  "password": "123456"
}
```

### Success Response

```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "abc123",
    "name": "Manan",
    "email": "manan@example.com",
    "role": "Admin"
  }
}
```

---

# Authentication Header

Protected endpoints require:

```bash
Authorization: Bearer <jwt_token>
```

---

# Lead Management

## Get All Leads

### Endpoint

```bash
GET /leads
```

### Description
Fetch all leads with filtering, sorting, searching, and pagination.

### Query Parameters

| Parameter | Description |
|---------|-------------|
| search | Search by name or email |
| status | Filter by lead status |
| source | Filter by lead source |
| sort | latest / oldest |
| page | Page number |

### Example

```bash
GET /leads?search=john&status=Qualified&sort=latest&page=1
```

### Success Response

```json
{
  "leads": [],
  "pagination": {
    "currentPage": 1,
    "totalPages": 3,
    "totalRecords": 25
  }
}
```

---

## Get Lead By ID

### Endpoint

```bash
GET /leads/:id
```

### Description
Fetch a specific lead.

### Example

```bash
GET /leads/abc123
```

---

## Create Lead

### Endpoint

```bash
POST /leads
```

### Access
Admin only

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "status": "New",
  "source": "Website"
}
```

### Success Response

```json
{
  "_id": "abc123",
  "name": "John Doe",
  "email": "john@example.com",
  "status": "New",
  "source": "Website"
}
```

---

## Update Lead

### Endpoint

```bash
PUT /leads/:id
```

### Access
Admin only

### Request Body

```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "status": "Qualified",
  "source": "Referral"
}
```

---

## Delete Lead

### Endpoint

```bash
DELETE /leads/:id
```

### Access
Admin only

### Success Response

```json
{
  "message": "Lead deleted"
}
```

---

# Roles & Permissions

## Admin
Can:
- Create leads
- Read leads
- Update leads
- Delete leads

## Sales
Can:
- View leads only

---

# Tech Stack

Frontend:
- React
- TypeScript
- Tailwind CSS
- React Router

Backend:
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs