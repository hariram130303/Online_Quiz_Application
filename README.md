Here’s an **extended, well-structured `README.md`** version for your **Online Quiz App (Full-Stack)** — including features, folder structure, tech stack, API info, and deployment instructions:

---

# 🧠 Online Quiz App (Full-Stack)

A full-stack **Online Quiz Application** built using **Flask + SQLite (Backend)** and **React + Vite + Tailwind CSS (Frontend)**.
This app allows users to take quizzes, fetch random questions from the backend, and view their scores — all in a simple and responsive interface.

---

## 🚀 Features

### 🖥️ Frontend

* Built with **React + Vite** for blazing-fast development
* Styled using **Tailwind CSS**
* Fetches quiz data from Flask backend
* Displays randomized questions and tracks score
* Responsive design (mobile-friendly)

### ⚙️ Backend

* Built using **Flask**
* Database powered by **SQLite**
* RESTful API endpoints for quiz data
* Supports **CORS** for frontend-backend communication
* Automatically creates database if not found

---

## 📁 Project Structure

```
online-quiz-app/
│
├── backend/
│   ├── app.py
│   ├── quiz.db
│   ├── quiz.sql
│   ├── requirements.txt
│   ├── __init__.py
│   └── utils/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🧩 Tech Stack

| Layer                 | Technology                |
| --------------------- | ------------------------- |
| **Frontend**          | React, Vite, Tailwind CSS |
| **Backend**           | Flask, SQLite             |
| **Language**          | Python, JavaScript        |
| **Build Tool**        | npm                       |
| **API Communication** | Fetch / Axios             |

---

## ⚡ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/online-quiz-app.git
cd online-quiz-app
```

---

### 2️⃣ Backend Setup

#### Navigate to the backend folder

```bash
cd backend
```

#### Create a virtual environment

```bash
python -m venv venv
```

#### Activate the virtual environment

* **Windows:**

  ```bash
  venv\Scripts\activate
  ```
* **Mac/Linux:**

  ```bash
  source venv/bin/activate
  ```

#### Install dependencies

```bash
pip install -r requirements.txt
```

#### Run the server

```bash
python app.py
```

By default, the backend runs on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

#### Navigate to the frontend folder

```bash
cd frontend
```

#### Install dependencies

```bash
npm install
```

#### Start the development server

```bash
npm run dev
```

The frontend runs on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint               | Description                   |
| ------ | ---------------------- | ----------------------------- |
| `GET`  | `/api/questions`       | Fetch all quiz questions      |
| `GET`  | `/api/question/random` | Fetch a random question       |
| `POST` | `/api/score`           | Submit quiz result (optional) |

Example Response:

```json
{
  "id": 1,
  "question": "What is the capital of France?",
  "options": ["Paris", "Berlin", "Madrid", "Rome"],
  "answer": "Paris"
}
```

---

## 🧠 Example Flow

1. The frontend requests quiz data from the Flask backend.
2. The backend retrieves random questions from SQLite.
3. The user answers questions one by one.
4. The frontend calculates and displays the final score.

---

## 🛠️ Deployment

### Backend (Flask)

You can deploy using:

* **Render**
* **Railway**
* **PythonAnywhere**
* **Google Cloud Run**

Make sure to:

* Allow CORS from frontend domain
* Set `host='0.0.0.0'` in `app.py` for production

### Frontend (React)

You can deploy using:

* **Vercel**
* **Netlify**
* **GitHub Pages**

Before deploying, update API base URL in your frontend:

```js
const BASE_URL = "https://your-backend-url.onrender.com";
```

---

## 📸 Screenshots *(Optional Section)*

| Quiz Page                            | Results Page                              |
| ------------------------------------ | ----------------------------------------- |
| ![Quiz Page](./screenshots/quiz.png) | ![Results Page](./screenshots/result.png) |

---

## 🧑‍💻 Contributing

1. Fork the repository
2. Create a new branch (`feature/add-new-quiz`)
3. Commit your changes
4. Push to your fork
5. Submit a Pull Request 🚀

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

## 💬 Acknowledgments

* Flask documentation: [https://flask.palletsprojects.com](https://flask.palletsprojects.com)
* React documentation: [https://react.dev](https://react.dev)
* Tailwind CSS: [https://tailwindcss.com](https://tailwindcss.com)

---
