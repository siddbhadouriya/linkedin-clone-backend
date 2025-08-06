# LinkedIn Clone Backend

This is the backend of a **mini LinkedIn clone**, built with Node.js and Express.js. It provides RESTful APIs for managing user profiles, experience, projects, and skills.

## 🚀 Features

- User Authentication (JWT-based)
- CRUD operations for:
  - Experience
  - Projects
  - Skills
- Modular route and model structure
- Environment configuration via `.env`

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB (via Mongoose)
- JWT (for auth)
- dotenv

## 📂 Project Structure

linkedin-clone-backend/
│
├── models/ # Mongoose models
│ ├── User.js
│ ├── Experience.js
│ ├── Project.js
│ └── Skill.js
│
├── routes/ # API routes
│ ├── auth.js
│ ├── experience.js
│ ├── project.js
│ └── skill.js
│
├── utils/ # Helper functions
│ └── helpers.js
│
├── .env # Environment variables
├── .gitignore
├── index.js # Entry point
├── package.json

bash
Copy
Edit

## 📦 Installation

1. Clone the repository:
   ```bash
   (https://github.com/siddbhadouriya/linkedin-clone-backend)
Install dependencies:

bash
Copy
Edit
npm install
Create a .env file:

env
Copy
Edit
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
Start the server:

bash
Copy
Edit
npm start
