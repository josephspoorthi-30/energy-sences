# ⚡ Energy Sences

A modern web application for monitoring, analyzing, and optimizing household energy consumption. Built with Flask and designed with a stunning, interactive UI.

![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-Framework-black?logo=flask)
![SQLite](https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌟 Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Secure login & signup with hashed passwords |
| 📊 **Dashboard** | Real-time overview of energy usage stats |
| 🏠 **Appliance Manager** | Add, track, and manage household appliances |
| 📈 **Analytics** | Visualize energy consumption patterns |
| 🔮 **Prediction** | Forecast future energy usage |
| ⚙️ **Optimization** | Smart tips to reduce energy consumption |
| 🌱 **Carbon Footprint** | Track and reduce your environmental impact |
| 👤 **Profile** | Customizable user profiles with avatar colors |

---

## 🛠️ Tech Stack

- **Backend:** Python, Flask, Flask-Login, Flask-SQLAlchemy
- **Database:** SQLite
- **Frontend:** HTML5, CSS3, JavaScript
- **Auth:** Werkzeug password hashing (PBKDF2-SHA256)
- **Deployment:** Gunicorn

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- pip

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/josephspoorthi-30/energy-sences.git
   cd energy-sences
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open in browser**
   ```
   http://localhost:5000
   ```

---

## 📁 Project Structure

```
energy-sences/
├── app.py                  # Main Flask application & routes
├── models.py               # Database models (User, Appliance)
├── create_user.py          # Utility to create users
├── requirements.txt        # Python dependencies
├── Procfile                # Deployment config (Gunicorn)
├── templates/              # HTML templates
│   ├── index.html          # Login / Signup page
│   ├── dashboard.html      # Main dashboard
│   ├── appliances.html     # Appliance management
│   ├── analytics.html      # Energy analytics
│   ├── prediction.html     # Usage prediction
│   ├── optimization.html   # Optimization tips
│   ├── carbon.html         # Carbon footprint tracker
│   └── profile.html        # User profile
├── static/                 # CSS & JavaScript assets
│   ├── *.css               # Stylesheets for each page
│   └── *.js                # Scripts for each page
└── .gitignore
```

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/login` | User login |
| `POST` | `/signup` | User registration |
| `GET` | `/api/profile` | Get user profile |
| `POST` | `/api/profile` | Update user profile |
| `POST` | `/api/profile/password` | Change password |
| `GET` | `/api/appliances` | List user appliances |
| `POST` | `/api/appliances` | Add new appliance |
| `DELETE` | `/api/appliances/<id>` | Remove appliance |

---

## 👨‍💻 Author

**josephspoorthi**

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
