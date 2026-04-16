# AI Prompt Library - Quick Start Guide

A complete full-stack web application for managing AI prompts. Learn full-stack development with Django and Angular.

---

## ⚡ Quick Start (5 minutes)

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm

### Start Backend

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend runs at: **http://localhost:8000**

### Start Frontend (in another terminal)

```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:4200**

### Done! 🎉

Open **http://localhost:4200** in your browser and start creating prompts!

---

## 📚 Features

✅ **View All Prompts** - Browse AI prompts in a grid layout
✅ **Create Prompts** - Add new prompts with validation
✅ **View Details** - Click any prompt to see full details
✅ **Track Views** - View count increments for each prompt
✅ **Responsive Design** - Works on all devices
✅ **Error Handling** - User-friendly error messages

---

## 🗂️ Project Structure

```
ai-prompt-library/
├── backend/          # Django REST API
└── frontend/         # Angular web application
```

---

## 🔌 API Endpoints

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/prompts/` | Get all prompts |
| POST | `/prompts/` | Create new prompt |
| GET | `/prompts/<id>/` | Get single prompt (increments views) |

---

## 📖 Documentation

- [SETUP.md](./SETUP.md) - Detailed setup instructions
- [API.md](./API.md) - Complete API documentation
- [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) - Project structure details

---

## 💡 Example API Calls

### Get All Prompts
```bash
curl http://localhost:8000/prompts/
```

### Create a Prompt
```bash
curl -X POST http://localhost:8000/prompts/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Python Tips",
    "content": "Master Python programming with these tips and tricks",
    "complexity": 5
  }'
```

### Get Single Prompt
```bash
curl http://localhost:8000/prompts/1/
```

---

## 🛠️ Technology Stack

**Backend:**
- Django 4.2
- SQLite Database
- Python Dictionary (View Count Cache)

**Frontend:**
- Angular 17
- TypeScript
- Reactive Forms
- RxJS

**Communication:**
- REST API
- JSON Format
- CORS Enabled

---

## 🚀 Deployment

### Backend Deployment
```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn promptlibrary.wsgi:application
```

### Frontend Build
```bash
npm run build
# Output: dist/ai-prompt-library/
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Backend on different port
python manage.py runserver 8001

# Frontend on different port
ng serve --port 4201
```

### Dependencies Not Installing
```bash
# Backend
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall

# Frontend
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
Make sure both servers are running:
- Backend: http://localhost:8000
- Frontend: http://localhost:4200

---

## 📝 Form Validation

**Title:**
- Required
- Minimum 3 characters
- Maximum 255 characters

**Content:**
- Required
- Minimum 10 characters
- Supports unlimited length

**Complexity:**
- Required
- Integer from 1 to 10
- 1-3: Easy
- 4-7: Medium
- 8-10: Hard

---

## 🎓 Learning Outcomes

By building this project, you'll learn:

✓ **Backend Development**
- Django project structure
- Models and ORM
- API views without DRF
- JSON responses
- Data validation
- CORS configuration

✓ **Frontend Development**
- Angular components
- Routing and navigation
- Services and HTTP calls
- Reactive forms
- RxJS observables
- State management

✓ **Full-Stack Concepts**
- Client-server architecture
- RESTful API design
- Request/response cycle
- Error handling
- Data persistence

---

## 📊 Project Statistics

- **Backend Files**: 10+
- **Frontend Files**: 15+
- **Total Lines of Code**: 1000+
- **Components**: 3
- **API Endpoints**: 3
- **Database Tables**: 1
- **Technologies**: 2 (Django + Angular)

---

## 🔒 Security Notes

**Development Only:**
- `DEBUG = True` (never in production)
- `SECRET_KEY` is public (change in production)
- No authentication implemented
- CORS allows all origins (restrict in production)

---

## 📞 Support

📖 **Documentation**: See SETUP.md, API.md, FOLDER_STRUCTURE.md
🔗 **Links**:
- Django Docs: https://docs.djangoproject.com/
- Angular Docs: https://angular.io/docs/
- SQLite Docs: https://www.sqlite.org/

---

## 📝 Next Steps

1. ✅ Set up both servers
2. ✅ Create a few prompts
3. ✅ Test all features
4. ✅ Explore the code
5. 📝 Modify and extend the application
6. 🚀 Deploy to production

---

## 🎉 Happy Coding!

Made with ❤️ for developers learning full-stack development.

---

**Version**: 1.0.0
**Last Updated**: April 2024
