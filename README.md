# Online Quiz Application

**Author:** Jessie Borras  
**Website:** jessiedev.xyz

## Description
An interactive quiz platform with different question types, timed quizzes, and a scoring system. Features an admin panel for creating and managing quizzes.

## Tech Stack
- **Backend:** PHP with Symfony Framework
- **Frontend:** React
- **Database:** MySQL
- **Containerization:** Docker

## Features
- Multiple question types (Multiple Choice, True/False, Short Answer)
- Timed quizzes with countdown
- Real-time scoring system
- Admin panel for quiz management
- User authentication and profiles
- Quiz analytics and results tracking

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js (for local development)
- PHP 8.1+ (for local development)

### Installation
1. Clone the repository
2. Copy environment files:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
3. Start the application:
   ```bash
   docker-compose up -d
   ```

### Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Admin Panel: http://localhost:3000/admin

## API Documentation
The API follows RESTful conventions with endpoints for:
- Authentication (`/api/auth`)
- Quizzes (`/api/quizzes`)
- Questions (`/api/questions`)
- Results (`/api/results`)
- Users (`/api/users`)

## License
MIT License# online-quiz-application
