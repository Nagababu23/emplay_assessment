# Project Folder Structure - AI Prompt Library

Detailed explanation of the complete project folder structure.

---

## Root Directory

```
ai-prompt-library/
├── backend/                    # Django backend application
├── frontend/                   # Angular frontend application
├── SETUP.md                    # Setup and installation guide
├── API.md                      # API documentation
└── FOLDER_STRUCTURE.md         # This file
```

---

## Backend Folder Structure

```
backend/
├── manage.py                   # Django management command entry point
├── requirements.txt            # Python dependencies list
├── db.sqlite3                  # SQLite database (created after migration)
├── .gitignore                  # Git ignore file
├── promptlibrary/              # Main Django project configuration
│   ├── __init__.py             # Python package marker (empty)
│   ├── settings.py             # Django configuration (database, apps, middleware, etc.)
│   ├── urls.py                 # Root URL routing configuration
│   ├── wsgi.py                 # WSGI application for production servers
│   └── asgi.py                 # ASGI application for async servers
│
└── prompts/                    # Django app for prompt management
    ├── __init__.py             # Python package marker (empty)
    ├── models.py               # Database models (Prompt model definition)
    ├── views.py                # API views (request handlers, JSON responses)
    ├── urls.py                 # App URL routing (maps URLs to views)
    ├── admin.py                # Django admin interface configuration
    ├── apps.py                 # App configuration and metadata
    ├── tests.py                # Unit tests (optional)
    │
    └── migrations/             # Database migration files
        ├── __init__.py         # Python package marker (empty)
        └── 0001_initial.py     # Initial migration (creates Prompt table)
```

### Backend Files Detailed Explanation

#### `manage.py`
- Entry point for Django management commands
- Usage: `python manage.py runserver`, `python manage.py migrate`, etc.
- Should not be modified usually

#### `requirements.txt`
- Lists all Python dependencies with versions
- Install with: `pip install -r requirements.txt`
- Contains: Django, django-cors-headers

#### `promptlibrary/settings.py`
- Central configuration file for the entire Django project
- Defines: INSTALLED_APPS, MIDDLEWARE, DATABASE, CORS settings, SECRET_KEY
- **Important**: Update CORS_ALLOWED_ORIGINS for different domains in production

#### `promptlibrary/urls.py`
- Root URL configuration
- Maps HTTP requests to app-specific URL configurations
- Routes all `/prompts/` requests to `prompts.urls`

#### `promptlibrary/wsgi.py`
- WSGI (Web Server Gateway Interface) application
- Used by production servers like Gunicorn
- Usually doesn't need modification

#### `promptlibrary/asgi.py`
- ASGI (Asynchronous Server Gateway Interface) application
- Used for async servers and WebSockets
- Usually doesn't need modification

#### `prompts/models.py`
- Defines the database schema
- Contains: Prompt model with fields (id, title, content, complexity, created_at)
- Django ORM translates this to SQL table

#### `prompts/views.py`
- Implements API endpoints as Python functions
- `prompt_list()` - Handles GET all and POST create
- `prompt_detail()` - Handles GET single prompt (increments view count)
- Returns JSON responses using `JsonResponse`
- **Key feature**: In-memory view_counts dictionary for tracking

#### `prompts/urls.py`
- Maps URL patterns to view functions
- Routes: `/prompts/` → prompt_list view
- Routes: `/prompts/<id>/` → prompt_detail view

#### `prompts/admin.py`
- Configures Django admin interface
- Allows admins to manage prompts via `/admin` page
- Defines which fields are displayed and searchable

#### `prompts/migrations/0001_initial.py`
- Database migration file
- Defines the SQL needed to create the Prompt table
- Run with: `python manage.py migrate`
- Each schema change creates a new migration file

---

## Frontend Folder Structure

```
frontend/
├── package.json                # NPM dependencies and scripts
├── package-lock.json           # Locked dependency versions (auto-generated)
├── angular.json                # Angular CLI configuration
├── tsconfig.json               # TypeScript compiler configuration
├── tsconfig.app.json           # App-specific TypeScript config
├── tsconfig.spec.json          # Test TypeScript configuration
├── .gitignore                  # Git ignore file
│
├── src/                        # Source code directory
│   ├── index.html              # Main HTML entry point
│   ├── main.ts                 # Angular bootstrap file
│   ├── styles.css              # Global application styles
│   ├── favicon.ico             # Browser tab icon
│   │
│   ├── assets/                 # Static assets
│   │
│   └── app/                    # Angular application source
│       ├── app.component.ts    # Root component (router outlet)
│       ├── app.routes.ts       # Route definitions
│       │
│       ├── services/           # Angular services
│       │   └── prompt.service.ts    # API communication service
│       │       - getAllPrompts()    # GET /prompts/
│       │       - getPromptById()    # GET /prompts/<id>/
│       │       - createPrompt()     # POST /prompts/
│       │
│       └── components/         # Angular components
│           ├── prompt-list/               # List page component
│           │   └── prompt-list.component.ts
│           │       - Display grid of all prompts
│           │       - Reactive click to detail page
│           │       - Show view count and complexity
│           │       - Loading and error states
│           │
│           ├── prompt-detail/            # Detail page component
│           │   └── prompt-detail.component.ts
│           │       - Show full prompt details
│           │       - Display view count
│           │       - Show creation date
│           │       - Navigate back to list
│           │
│           └── create-prompt/            # Create form component
│               └── create-prompt.component.ts
│                   - Reactive form with validation
│                   - Real-time form field hints
│                   - Complexity level slider
│                   - Submit and validation feedback
│
└── dist/                       # Production build output (created by: npm run build)
    └── ai-prompt-library/      # Compiled Angular app
```

### Frontend Files Detailed Explanation

#### `package.json`
- NPM project configuration
- Defines dependencies: @angular/core, @angular/forms, rxjs, etc.
- Defines scripts: start (ng serve), build, test, etc.
- Install dependencies with: `npm install`

#### `angular.json`
- Angular CLI configuration
- Defines: source root, build output, dev server port, build options
- Rarely needs modification

#### `tsconfig.json`
- TypeScript compiler configuration
- Defines: module system, target, strict mode, path aliases
- Base configuration for all TypeScript files

#### `src/index.html`
- Main HTML file served to browser
- Contains `<app-root></app-root>` where Angular app is mounted
- Add meta tags, links, scripts here

#### `src/main.ts`
- Angular bootstrap entry point
- Calls `bootstrapApplication(AppComponent, ...)`
- Configures providers: Router, HttpClient
- Loaded by Angular CLI and executed first

#### `src/styles.css`
- Global CSS styles for entire application
- Applies to all components
- Include global CSS variables, resets, typography

#### `src/app/app.component.ts`
- Root component of the application
- Contains `<router-outlet></router-outlet>` for routing
- Usually minimal, delegates to other components

#### `src/app/app.routes.ts`
- Routing configuration
- Defines: Routes array with path-to-component mappings
- Wildcard route `**` redirects to `/` (404 handling)
- Routes:
  - `/` → PromptListComponent
  - `/detail/:id` → PromptDetailComponent
  - `/create` → CreatePromptComponent

#### `src/app/services/prompt.service.ts`
- Angular service for API communication
- Injected into components via dependency injection
- Methods:
  - `getAllPrompts()` - GET /prompts/
  - `getPromptById(id)` - GET /prompts/{id}/
  - `createPrompt(data)` - POST /prompts/
- Uses HttpClient for HTTP requests
- Returns Observable for reactive data handling

#### `src/app/components/prompt-list/prompt-list.component.ts`
- Displays all prompts in a grid
- Features:
  - Fetch prompts on component init
  - Grid layout (responsive, auto-fill)
  - Click card to navigate to detail
  - Color-coded complexity badges
  - Show preview of content (first 150 chars)
  - Display view count and date
  - Loading, error, and empty states

#### `src/app/components/prompt-detail/prompt-detail.component.ts`
- Displays single prompt details
- Features:
  - Fetch single prompt by ID from URL params
  - Show full content with formatting
  - Display metadata (ID, complexity, views, date)
  - Navigate back and to create page
  - View count increments each visit
  - 404 handling if prompt doesn't exist

#### `src/app/components/create-prompt/create-prompt.component.ts`
- Form for creating new prompts
- Features:
  - Reactive Forms with validation
  - Title validation (min 3 chars)
  - Content validation (min 10 chars)
  - Complexity slider (1-10)
  - Real-time character counters
  - Form error messages
  - Submit handling with feedback
  - Success message and redirect

---

## File Dependencies and Data Flow

### When User Views Prompts List

```
1. app.component.ts renders
2. app.routes.ts routes to /
3. prompt-list.component.ts initialized
4. ngOnInit() calls prompt.service.getAllPrompts()
5. Service makes HTTP GET to localhost:8000/prompts/
6. Django backend returns JSON
7. Component displays prompts in grid
```

### When User Creates a Prompt

```
1. User navigates to /create
2. create-prompt.component.ts initialized
3. Reactive form defined with validators
4. User fills form and submits
5. Component calls prompt.service.createPrompt()
6. Service makes HTTP POST to localhost:8000/prompts/
7. Django validates data
8. If valid, creates Prompt in database
9. Returns created prompt data
10. Component shows success message
11. Redirects to prompt list
```

### When User Views Prompt Details

```
1. User clicks prompt card
2. Router navigates to /detail/:id
3. prompt-detail.component.ts initialized
4. Component extracts ID from URL params
5. Component calls prompt.service.getPromptById(id)
6. Service makes HTTP GET to localhost:8000/prompts/{id}/
7. Django increments view count in memory
8. Returns prompt with updated view count
9. Component displays details
```

---

## Backend-Frontend Communication

### Request Flow

```
Angular Frontend              HTTP                Django Backend
================            ======                ==============

Browser UI
    ↓
Component (prompt-list)
    ↓
Service (getAllPrompts)
    ↓
HttpClient.get()  ──────────GET /prompts/────→  views.py (prompt_list)
    ↑                                              ↓
                                                models.py (Prompt)
                                                   ↓
                                                Database (SQLite)
    ↓
HttpClient response  ←─────JSON {data}────────  JsonResponse()
    ↓
Component processes data
    ↓
Template renders output
```

---

## Environment and Configuration Files

### Backend Configuration
- `backend/promptlibrary/settings.py` - Main configuration
  - DEBUG = True (development only!)
  - ALLOWED_HOSTS = ['*']
  - CORS_ALLOWED_ORIGINS = ['http://localhost:4200', ...]

### Frontend Configuration
- `frontend/angular.json` - Angular CLI config
- `frontend/tsconfig.json` - TypeScript config
- `frontend/src/app/services/prompt.service.ts` - API base URL
  - `private apiUrl = 'http://localhost:8000/prompts'`

---

## Key Conventions Used

### Naming Conventions

**Backend (Python):**
- Module names: lowercase with underscores (e.g., `prompt_list`)
- Class names: CamelCase (e.g., `Prompt`)
- Variable names: lowercase with underscores (e.g., `view_counts`)

**Frontend (TypeScript):**
- Component class: CamelCase + 'Component' (e.g., `PromptListComponent`)
- Service class: CamelCase + 'Service' (e.g., `PromptService`)
- File names: kebab-case (e.g., `prompt-list.component.ts`)
- Interface names: CamelCase (e.g., `Prompt`, `ApiResponse`)

### Project Structure Principles

1. **Separation of Concerns**
   - Backend: Models, Views, URLs separate
   - Frontend: Services, Components, Routing separate

2. **DRY (Don't Repeat Yourself)**
   - Common API calls in service
   - Reusable components

3. **Single Responsibility**
   - Each component does one thing
   - Each view handles one endpoint

---

## Typical Development Workflow

1. **Modify Backend Model** → Create migration → Run migration
2. **Modify API View** → Restart server → Test with curl/Postman
3. **Modify Angular Component** → Auto-reload on save (ng serve)
4. **Both** → Run both servers in separate terminals

---

## Common File Modifications

### To Add a New API Endpoint

1. Edit `backend/prompts/views.py` - Add new view function
2. Edit `backend/prompts/urls.py` - Add new URL pattern
3. Edit `frontend/src/app/services/prompt.service.ts` - Add service method
4. Create new component in `frontend/src/app/components/`
5. Edit `frontend/src/app/app.routes.ts` - Add route

### To Modify Database Schema

1. Edit `backend/prompts/models.py` - Modify Prompt model
2. Create migration: `python manage.py makemigrations`
3. Apply migration: `python manage.py migrate`
4. Update service methods if needed
5. Update component templates

---

**End of Folder Structure Documentation** ✓
