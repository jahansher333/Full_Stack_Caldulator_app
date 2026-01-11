# Calculator App

A simple calculator application built with **Next.js** (frontend) and **FastAPI** (backend), containerized with Docker.

## Project Structure

```
.
├── backend/
│   ├── main.py           # FastAPI application
│   ├── requirements.txt  # Python dependencies
│   ├── Dockerfile        # Backend Docker configuration
│   └── .dockerignore
├── frontend/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Calculator component
│   │   └── globals.css   # Styles
│   ├── package.json      # Node.js dependencies
│   ├── Dockerfile        # Frontend Docker configuration
│   └── .dockerignore
├── docker-compose.yml    # Docker orchestration
└── README.md
```

## Features

- Basic arithmetic operations: Add, Subtract, Multiply, Divide
- Percentage and plus/minus functions
- Calculation history
- Modern, responsive UI
- Error handling for division by zero

## Quick Start with Docker

### Prerequisites

- Docker
- Docker Compose

### Running the Application

1. **Build and start the containers:**

   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

3. **Stop the containers:**

   ```bash
   docker-compose down
   ```

## Running Locally (Development)

### Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

The API will be available at http://localhost:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at http://localhost:3000

## API Endpoints

### POST /calculate

Calculate the result of an arithmetic operation.

**Request Body:**
```json
{
  "num1": 10,
  "num2": 5,
  "operation": "add"
}
```

**Operations:** `add`, `subtract`, `multiply`, `divide`

**Response:**
```json
{
  "result": 15,
  "expression": "10 + 5 = 15"
}
```

### GET /health

Health check endpoint.

### GET /

Root endpoint - returns API status.

## Environment Variables

### Frontend

- `NEXT_PUBLIC_API_URL`: URL of the backend API (default: `http://localhost:8000`)

## Docker Images

- **Backend:** Python 3.11 slim image with FastAPI and Uvicorn
- **Frontend:** Node.js 20 Alpine image with Next.js standalone output

## License

MIT
