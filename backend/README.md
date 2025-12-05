# Reservation Portal - Backend

This is the backend API for the Reservation Portal, built with Node.js, Express, and Prisma.

## Features

-   **RESTful API**: Endpoints for authentication and reservation management.
-   **Authentication**: JWT-based authentication for secure access.
-   **Database**: MySQL database interaction using Prisma ORM.
-   **CORS Support**: Configured to allow requests from the frontend.

## Tech Stack

-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **ORM**: Prisma
-   **Database**: MySQL
-   **Authentication**: JSON Web Tokens (JWT) & bcryptjs

## Prerequisites

-   Node.js (v18 or higher recommended)
-   MySQL Database

## Environment Variables

Create a `.env` file in the root of the `backend` directory with the following variables:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your_secure_jwt_secret_key"
PORT=4000
```

Replace `USER`, `PASSWORD`, `HOST`, `PORT`, and `DATABASE` with your MySQL credentials.

## Getting Started

1.  **Install Dependencies**:

    ```bash
    npm install
    ```

2.  **Database Setup**:

    Ensure your MySQL server is running and the database specified in `DATABASE_URL` exists (or let Prisma create it).

    ```bash
    # Run migrations to create tables
    npx prisma migrate dev --name init
    
    # (Optional) Seed the database
    npx prisma db seed
    ```

3.  **Run the Server**:

    ```bash
    # Development mode (with watch)
    npm run dev
    
    # Production start
    npm start
    ```

    The server will start on port 4000 (or the port specified in `.env`).

## API Endpoints

### Authentication
-   `POST /api/auth/login`: Login user and return JWT token.
-   `POST /api/auth/register`: Register a new user (if implemented).

### Reservations
-   `GET /api/reservations`: Get all reservations (Protected).
-   `POST /api/reservations`: Create a new reservation (Protected).
-   `PUT /api/reservations/:id`: Update a reservation (Protected).
-   `DELETE /api/reservations/:id`: Delete a reservation (Protected).

## Project Structure

-   `src/index.js`: Entry point of the application.
-   `src/routes`: API route definitions.
-   `src/controllers`: Request handling logic.
-   `src/middleware`: Custom middleware (e.g., authentication).
-   `prisma/schema.prisma`: Database schema definition.
