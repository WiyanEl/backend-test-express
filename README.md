# Backend Test Express API

REST API Backend menggunakan Express.js, TypeScript, Prisma ORM, PostgreSQL dan JWT Authentication.

## Tech Stack

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* PostgreSQL
* JWT Authentication
* Multer (Upload Image)
* bcrypt

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
cd backend_test_express
```

---

## Install Dependencies

Menggunakan PNPM:

```bash
pnpm install
```

---

# Environment Variables

Buat file `.env`

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/backend_test_express"

JWT_SECRET="your-secret-key"
```

---

# Prisma Setup

## Generate Prisma Client

```bash
pnpm prisma generate
```

---

## Push Database Schema

```bash
pnpm prisma db push
```

---

## Run Seeder

```bash
pnpm prisma db seed
```

---

# Run Development Server

```bash
pnpm dev
```

Server akan berjalan di:

```txt
http://localhost:3000
```

---

# API Documentation

Base URL:

```txt
http://localhost:3000/api
```

---

# Authentication

Menggunakan JWT Bearer Token.

Contoh Header:

```txt
Authorization: Bearer <token>
```

---

# Endpoints

## Auth

### Register

```http
POST /auth/register
```

Body:

```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Login

```http
POST /auth/login
```

Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "status": 0,
  "message": "Login Sukses",
  "data": {
    "token": "jwt-token"
  }
}
```

---

# Profile

## Get Profile

```http
GET /profile
```

---

## Update Profile

```http
PUT /profile/update
```

Body:

```json
{
  "first_name": "John",
  "last_name": "Updated"
}
```

---

## Upload Profile Image

```http
PUT /profile/image
```

Form Data:

```txt
image: file
```

Supported format:

* jpeg
* jpg
* png

---

# Banner

## Get All Banner

```http
GET /banner
```

---

# Service

## Get All Service

```http
GET /service
```

---

# Balance

## Get Balance

```http
GET /balance
```

Response:

```json
{
  "status": 0,
  "message": "Get Balance Berhasil",
  "data": {
    "balance": 100000
  }
}
```

---

# Top Up

## Top Up Balance

```http
POST /topup
```

Body:

```json
{
  "amount": 50000
}
```

---

# Transaction

## Create Transaction

```http
POST /transaction
```

Body:

```json
{
  "service_code": "PLN_PRABAYAR"
}
```

Response:

```json
{
  "status": 0,
  "message": "Transaksi berhasil",
  "data": {
    "invoice_number": "INV28052026-001",
    "service_code": "PLN_PRABAYAR",
    "service_name": "PLN Prabayar",
    "transaction_type": "PAYMENT",
    "total_amount": 10000,
    "created_on": "2026-05-28T10:10:10.000Z"
  }
}
```

---

# Transaction History

## Get Transaction History

```http
GET /transaction/history?offset=0&limit=5
```

Query Params:

| Parameter | Type   | Required |
| --------- | ------ | -------- |
| offset    | number | optional |
| limit     | number | optional |

Response:

```json
{
  "status": 0,
  "message": "Get History Berhasil",
  "data": {
    "offset": 0,
    "limit": 5,
    "records": []
  }
}
```

---

# Project Structure

```txt
src/
├── controllers/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── validations/
├── utils/
├── lib/
└── server.ts
```

---

# Scripts

## Run Development

```bash
pnpm dev
```

---

## Generate Prisma Client

```bash
pnpm prisma generate
```

---

## Push Schema

```bash
pnpm prisma db push
```

---

## Run Seeder

```bash
pnpm prisma db seed
```

---

# Notes

* Semua endpoint private menggunakan JWT Authentication
* Password disimpan menggunakan bcrypt hashing
* Upload image menggunakan Multer
* Database menggunakan PostgreSQL
* ORM menggunakan Prisma

---

# Author

Developed by Wiyan Barkah Elmansyah