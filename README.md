📝 Fullstack Blog Application (Django REST + React)

A modern blog platform where users can register, log in, create, edit, delete, and view public posts.
Built using Django REST Framework for backend & React for frontend.

🚀 Tech Stack
Backend

Python

Django

Django REST Framework

JWT Authentication

SQLite (development)

Frontend

React

Fetch API / Axios

Context API (for authentication state)

✨ Features

✔ User Registration & Login (JWT Auth)
✔ Create, Edit & Delete Blog Posts
✔ Public Post Listing
✔ Secure API access
✔ Simple UI (React)
✔ CORS-enabled communication

📂 Project Structure
project_blog/
│── project_blog/          # Django project configuration
│── accounts/              # Auth (JWT login/register)
│── posts/                 # Blog post CRUD API
│── db.sqlite3
│── manage.py

blog_frontend/
│── src/
│   ├── Login.js
│   ├── PostList.js
│   ├── PostForm.js
│   ├── App.js
│── package.json

🔧 Backend Setup (Django)
cd project_blog
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver


Backend runs at:

👉 http://127.0.0.1:8000/

🔧 Frontend Setup (React)
cd blog_frontend
npm install
npm start


Frontend runs at:

👉 http://localhost:3000/

📌 API Endpoints
Authentication
Method	Endpoint	Description
POST	/api/login/	Login & get JWT
POST	/api/register/	Create user
Posts
Method	Endpoint	Description
GET	/api/posts/	List posts
POST	/api/posts/	Create post
PUT	/api/posts/<id>/	Update post
DELETE	/api/posts/<id>/	Delete post
🔐 Authentication Flow (JWT)

Login → backend returns token

React stores token (localStorage / state)

Protected requests use header:

Authorization: Bearer <token>

🧪 Testing the Project
Backend Testing

Use Postman / curl:

POST http://127.0.0.1:8000/api/login/

Frontend Testing

Open browser:

👉 http://localhost:3000/

Click login → See posts → Create new post → Edit/Delete.

📝 Environment Variables (Frontend)

In src API calls, backend URL can be edited:

const API = "http://127.0.0.1:8000/api";

💡 Future Improvements

🔸 Pagination
🔸 Image uploads
🔸 Comments system
🔸 User Profiles
🔸 React Router navigation


👤 Author

Banu Mariwan
🔗 GitHub: https://github.com/banumariwan

📄 License

This project is open-source and free to modify.
