# ShaadiBio - Marriage BioData Generator

A full-stack web application designed to help users easily create, preview, and download professional marriage biodatas. This project allows users to input their personal, family, and professional details to generate beautifully formatted biodata templates.

## Live Demo Link
*[Add your Vercel or Netlify link here after deployment]*

## Project Screenshots
*[Add some screenshots of your application here. You can capture them and upload to your repository, then link them like this: `![Screenshot](link)`]*

## Technologies Used
**Frontend:**
* React.js (Vite)
* Tailwind CSS
* React Router DOM

**Backend:**
* Node.js
* Express.js
* MongoDB (Mongoose)
* CORS & Dotenv

## Short Explanation of Implementation

The application is built using a modern MERN (MongoDB, Express, React, Node.js) stack architecture:

1. **Frontend Architecture:**
   * Built as a Single Page Application (SPA) using React and Vite for fast performance.
   * Utilizes Tailwind CSS for a highly responsive, custom, and modern user interface.
   * Implements a state-driven form that updates a live preview of the biodata in real-time.

2. **Backend Architecture:**
   * Designed as a RESTful API using Node.js and Express.
   * Handles user data processing and communicates with the MongoDB database using Mongoose models.
   * Ensures secure cross-origin requests utilizing the `cors` middleware, allowing seamless integration with the frontend.

3. **Data Flow:**
   * Users fill out their information on the frontend form.
   * The data is processed and sent via HTTP requests to the backend API.
   * The backend validates and stores the document in a MongoDB NoSQL database.
   * Users can view their generated biodatas via the responsive template engine on the frontend.
"# Assignment" 
