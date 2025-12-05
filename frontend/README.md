# Reservation Portal - Frontend

This is the frontend application for the Reservation Portal, built with [Next.js](https://nextjs.org) and [Tailwind CSS](https://tailwindcss.com).

## Features

-   **User Authentication**: Secure login for administrators.
-   **Dashboard**: Overview of all reservations with search and pagination.
-   **Reservation Management**: Create, update, and delete reservations.
-   **Responsive Design**: Optimized for various screen sizes.

## Tech Stack

-   **Framework**: Next.js 16 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v4
-   **State Management**: React Hooks (useState, useEffect)

## Prerequisites

-   Node.js (v18 or higher recommended)
-   Backend API running on `http://localhost:4000` (see Backend README)

## Getting Started

1.  **Install Dependencies**:

    ```bash
    npm install
    # or
    yarn install
    ```

2.  **Run the Development Server**:

    ```bash
    npm run dev
    ```

3.  **Open the Application**:

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Configuration

The application is currently configured to communicate with the backend at `http://localhost:4000/api`. This is defined in `lib/api.js`.

## Scripts

-   `npm run dev`: Runs the app in development mode.
-   `npm run build`: Builds the app for production.
-   `npm run start`: Runs the built app in production mode.
-   `npm run lint`: Runs ESLint to check for code quality issues.
