# AI Prompt Library - Setup Instructions

A complete full-stack web application for managing and sharing AI prompts.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Python 3.10+** (for Django backend)
- **Node.js 18+** and **npm** (for Angular frontend)
- **Git** (optional, for version control)

---

## Project Structure

```
ai-prompt-library/
├── backend/                 # Django backend
│   ├── manage.py           # Django management script
│   ├── requirements.txt    # Python dependencies
│   ├── promptlibrary/      # Main Django project config
│   │   ├── __init__.py
│   │   ├── settings.py     # Django settings
│   │   ├── urls.py         # URL routing
│   │   ├── wsgi.py         # WSGI configuration
│   │   └── asgi.py         # ASGI configuration
│   ├── prompts/            # Django app for prompts
│   │   ├── models.py       # Database models
│   │   ├── views.py        # API views (no DRF, pure Django)
│   │   ├── urls.py         # App URL routing
│   │   ├── admin.py        # Admin interface
│   │   ├── apps.py         # App config
│   │   └── migrations/     # Database migrations
│   └── db.sqlite3          # SQLite database (created on first run)
│
├── frontend/               # Angular frontend
│   ├── package.json        # NPM dependencies
│   ├── angular.json        # Angular CLI config
│   ├── tsconfig.json       # TypeScript config
│   ├── src/
│   │   ├── index.html      # Main HTML file
│   │   ├── main.ts         # Angular bootstrap
│   │   ├── styles.css      # Global styles
│   │   └── app/
│   │       ├── app.component.ts        # Root component
│   │       ├── app.routes.ts           # Routing config
│   │       ├── services/
│   │       │   └── prompt.service.ts   # API service
│   │       └── components/
│   │           ├── prompt-list/        # List page component
│   │           ├── prompt-detail/      # Detail page component
│   │           └── create-prompt/      # Create form component
│   └── dist/               # Production build (created on build)
└── docs/                   # Documentation
    ├── SETUP.md           # This file
    ├── API.md             # API documentation
    └── FOLDER_STRUCTURE.md # Detailed folder structure
```

---

## Backend Setup (Django)

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Create a Python Virtual Environment

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

**Installed packages:**
- Django 4.2.11 - Web framework
- django-cors-headers 4.3.1 - CORS support for frontend

### Step 4: Apply Database Migrations

```bash
python manage.py migrate
```

This creates the SQLite database (`db.sqlite3`) and necessary tables.

### Step 5: Create a Superuser (Optional - for Django Admin)

```bash
python manage.py createsuperuser
```

Follow the prompts to create an admin account. You can skip this if you don't need admin access.

### Step 6: Run the Django Development Server

```bash
python manage.py runserver
```

The backend will be available at: **http://localhost:8000**

API endpoints:
- `GET http://localhost:8000/prompts/` → List all prompts
- `POST http://localhost:8000/prompts/` → Create a new prompt
- `GET http://localhost:8000/prompts/<id>/` → Get a single prompt

---

## Frontend Setup (Angular)

### Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all Angular and required packages defined in `package.json`.

### Step 3: Run the Angular Development Server

```bash
npm start
```

Or equivalently:

```bash
ng serve
```

The frontend will be available at: **http://localhost:4200**

### (Optional) Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

---

## Running Both Servers

### Terminal 1 - Backend Server

```bash
cd backend
# Activate virtual environment (if not already active)
# On Windows: venv\Scripts\activate
# On macOS/Linux: source venv/bin/activate
python manage.py runserver
```

Expected output:
```
Starting development server at http://127.0.0.1:8000/
```

### Terminal 2 - Frontend Server

```bash
cd frontend
npm start
```

Expected output:
```
✔ Compiled successfully.
Application bundle generated successfully.

Application running on: http://localhost:4200
```

Now you can:
1. Open **http://localhost:4200** in your browser
2. View all prompts
3. Create new prompts
4. View individual prompt details
5. Track view counts

---

## Testing the Application

### Via the Web Interface

1. Navigate to **http://localhost:4200**
2. Click "Create New Prompt"
3. Fill in the form with:
   - **Title**: "Test Prompt"
   - **Content**: "This is a test prompt for the AI Prompt Library"
   - **Complexity**: 5
4. Submit the form
5. View the created prompt in the list
6. Click on a prompt to see its details
7. The view count will increment each time you view a prompt

### Via API (Using Curl)

See [API.md](./API.md) for detailed API requests.

---

## Troubleshooting

### Django Backend Issues

**Port 8000 already in use:**
```bash
python manage.py runserver 8001
```

**Database errors:**
```bash
python manage.py migrate --run-syncdb
```

**Module import errors:**
```bash
pip install -r requirements.txt --force-reinstall
```

### Angular Frontend Issues

**Port 4200 already in use:**
```bash
ng serve --port 4201
```

**Module not found errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**CORS error in browser console:**
Make sure Django backend is running on `http://localhost:8000`

### Database Reset

To start fresh with a new database:

```bash
# Backend
cd backend
rm db.sqlite3  # or del db.sqlite3 on Windows
python manage.py migrate
```

---

## Project Features

✅ **View All Prompts** - Fetch and display all prompts in a grid layout
✅ **Create Prompts** - Add new prompts with title, content, and complexity
✅ **View Details** - Click any prompt to see full details
✅ **Track Views** - View count increments each time a prompt is accessed
✅ **Validation** - Frontend and backend validation for data integrity
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Error Handling** - User-friendly error messages
✅ **Clean Code** - Well-commented, beginner-friendly code

---

## API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/prompts/` | Get all prompts |
| POST | `/prompts/` | Create a new prompt |
| GET | `/prompts/<id>/` | Get a single prompt (increments view count) |

---

## Technology Stack

**Backend:**
- Django 4.2 - Python web framework
- SQLite - Local database
- Python dictionary - In-memory view count cache

**Frontend:**
- Angular 17 - Frontend framework
- TypeScript - Strong typing for JavaScript
- Reactive Forms - Advanced form handling
- RxJS - Reactive programming

**Communication:**
- JSON - Data format
- HTTP REST API - Communication protocol
- CORS - Cross-origin requests

---

## Common Commands

| Purpose | Command |
|---------|---------|
| Start Django | `python manage.py runserver` |
| Start Angular | `npm start` |
| Install dependencies (Backend) | `pip install -r requirements.txt` |
| Install dependencies (Frontend) | `npm install` |
| Django migrations | `python manage.py migrate` |
| Django shell | `python manage.py shell` |
| Build Angular for production | `npm run build` |
| Android shell | `python manage.py admin` |

---

## Next Steps

1. Explore the code structure
2. Run the application locally
3. Test all features
4. Modify and extend the application as needed
5. Deploy to production (if desired)

---

## Support

For issues or questions, refer to:
- Django Documentation: https://docs.djangoproject.com/
- Angular Documentation: https://angular.io/docs
- SQLite Documentation: https://www.sqlite.org/

---

**Happy Coding! 🚀**
