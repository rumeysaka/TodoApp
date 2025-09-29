# Todo Fullstack Application

A todo application built with React + TypeScript frontend and C# Web API backend.

## Features

- Create, read, update, and delete todos.
- Tasks are set to 10 characters or more in input, set with more real-time validations.
- Due dates can be selected with a calendar and time picker.
- Tasks that have due date in the past are labeled overdue.
- Tasks can be marked done/undone.
- Tasks are filterable with categories.
- All the inputs and fields are accessible with ARIA attributes.
- Clean responsive UI with Tailwind CSS.
- SQLite database with Entity Framework Core.
- Error handling and validation on both frontend and backend.

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- .NET 9 Web API
- ASP.NET Core for building RESTful APIs
- Entity Framework Core with SQLite
- Swagger for API documentation
- CORS enabled for frontend integration

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- .NET 9 SDK

### Backend Setup
```bash
cd todo-api
dotnet restore
dotnet run
```
API will be available at `https://localhost:7280`

### Frontend Setup
```bash
cd todo-web
npm install
npm run dev
```
Frontend will be available at `http://localhost:5173`

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `GET /api/todos/{id}` - Get todo by ID
- `PUT /api/todos/{id}/toggle-done` - Toggle todo completion status
- `DELETE /api/todos/{id}` - Delete a todo

## Project Structure

```
TodoFullstack/
├── todo-api/          # C# Web API backend
│   ├── Controllers/   # API controllers
│   ├── Models/        # Data models
│   ├── Services/      # Business logic
│   └── Data/          # Database context
└── todo-web/          # React frontend
    ├── src/
    │   ├── components/ # React components
    │   ├── pages/      # Page components
    │   ├── services/   # API services
    │   └── types/      # TypeScript types
```