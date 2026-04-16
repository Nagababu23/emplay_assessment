# AI Prompt Library - Deployment Guide

Complete guide to publish your full-stack application to the internet.

---

## 🚀 Deployment Options

Choose one based on your needs:

### Option 1: **Vercel + Railway** (Easiest for Beginners) ⭐ **RECOMMENDED**
- Frontend: Deploy on **Vercel** (free)
- Backend: Deploy on **Railway** (free tier available)
- **Best for**: Quick deployment, minimal configuration

### Option 2: **Heroku** (All-in-one, but paid now)
- Deploy both frontend and backend
- **Cost**: ~$7-50/month

### Option 3: **PythonAnywhere + Netlify**
- Backend: **PythonAnywhere** (free tier available)
- Frontend: **Netlify** (free)

### Option 4: **Docker + DigitalOcean / AWS**
- Full control, more complex setup
- **Cost**: ~$5-20/month

---

## 🌟 RECOMMENDED: Vercel + Railway (Easiest)

### Step 1: Prepare Backend for Deployment

#### 1a. Update Django Settings

Edit `backend/promptlibrary/settings.py`:

```python
# Add at the beginning
import os
import dj_database_url

# Change DEBUG
DEBUG = os.environ.get('DEBUG', 'False') == 'True'

# Change ALLOWED_HOSTS
ALLOWED_HOSTS = os.environ.get('ALLOWED_HOSTS', 'localhost,127.0.0.1').split(',')

# Update database for production
if os.environ.get('DATABASE_URL'):
    DATABASES['default'] = dj_database_url.config(default=os.environ['DATABASE_URL'])
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }

# Add this for security
CSRF_TRUSTED_ORIGINS = os.environ.get('CSRF_TRUSTED_ORIGINS', 'http://localhost:8000').split(',')
```

#### 1b. Update requirements.txt

Add these lines to `backend/requirements.txt`:

```
Django==4.2.11
django-cors-headers==4.3.1
gunicorn==21.2.0
dj-database-url==2.1.0
whitenoise==6.6.0
python-decouple==3.8
```

#### 1c. Create Procfile for Railway

Create `backend/Procfile`:

```
web: python manage.py migrate && gunicorn promptlibrary.wsgi:application
```

#### 1d. Create .gitignore

Create `backend/.gitignore` (if not exists):

```
venv/
*.pyc
__pycache__/
db.sqlite3
*.sqlite3
.env
.env.local
node_modules/
dist/
.DS_Store
```

---

### Step 2: Deploy Backend on Railway

#### 2a. Create Railway Account

1. Go to https://railway.app
2. Sign up with GitHub (recommended)
3. Create a new project

#### 2b. Connect GitHub Repository

1. Push your code to GitHub:

```bash
cd c:\Users\91944\Downloads\asss
git init
git add .
git commit -m "Initial commit: AI Prompt Library"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-prompt-library.git
git push -u origin main
```

2. In Railway:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Select your `ai-prompt-library` repo
   - Select `backend` as the root directory

#### 2c. Configure Environment Variables

In Railway Dashboard:
1. Go to Variables
2. Add these environment variables:

```
DEBUG=False
ALLOWED_HOSTS=*.railway.app,yourdomain.com
SECRET_KEY=your-secret-key-here-make-it-long-and-random
DATABASE_URL=postgresql://user:password@host/dbname
CORS_ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
```

3. Railway will automatically generate `DATABASE_URL` if you add PostgreSQL

#### 2d. Add PostgreSQL Database

1. In Railway: Click "Add Plugin"
2. Select "PostgreSQL"
3. The `DATABASE_URL` will be auto-generated

#### 2e. Deploy

Railway auto-deploys when you push to GitHub. Wait 5-10 minutes.

Your backend URL will be: `https://your-project.up.railway.app`

---

### Step 3: Deploy Frontend on Vercel

#### 3a. Update API URL

Edit `frontend/src/app/services/prompt.service.ts`:

Change:
```typescript
private apiUrl = 'http://localhost:8000/prompts';
```

To:
```typescript
private apiUrl = environment.apiUrl + '/prompts';
```

Create `frontend/src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000'
};
```

Create `frontend/src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend.up.railway.app'
};
```

Update imports in `prompt.service.ts`:

```typescript
import { environment } from '../../../environments/environment';
```

#### 3b. Create Vercel Config

Create `frontend/vercel.json`:

```json
{
  "buildCommand": "ng build",
  "outputDirectory": "dist",
  "devCommand": "ng serve",
  "env": {
    "NG_APP_API_URL": "https://your-backend.up.railway.app"
  }
}
```

#### 3c. Create Vercel Account & Deploy

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "New Project"
4. Select your GitHub repo
5. Click "Import"
6. Set Root Directory: `frontend`
7. Click "Deploy"

Your frontend URL will be: `https://your-app-staging.vercel.app`

---

## 📋 Alternative: PythonAnywhere + Netlify (Free)

### Backend on PythonAnywhere

1. Go to https://www.pythonanywhere.com
2. Sign up (free tier available)
3. Upload your backend code via Web tab
4. Set up virtualenv:
   ```
   mkvirtualenv --python=/usr/bin/python3.8 myenv
   pip install -r requirements.txt
   ```
5. Set WSGI config file
6. Enable HTTPS
7. Your URL: `yourusername.pythonanywhere.com`

### Frontend on Netlify

1. Go to https://netlify.com
2. Click "Add new site"
3. Connect GitHub repo
4. Build command: `ng build`
5. Publish directory: `dist/ai-prompt-library`
6. Set environment variable: `NG_APP_API_URL=https://yourusername.pythonanywhere.com`

---

## 🔒 Security Checklist

Before going to production:

- ✅ Change `SECRET_KEY` in Django settings
- ✅ Set `DEBUG = False`
- ✅ Update `ALLOWED_HOSTS` with your domain
- ✅ Update `CORS_ALLOWED_ORIGINS` with frontend domain
- ✅ Use HTTPS everywhere
- ✅ Store sensitive data in environment variables (never in code)
- ✅ Use strong database password
- ✅ Configure firewall/security rules

---

## 📝 Domain Setup (Optional)

### Connect Custom Domain

**For Vercel (Frontend):**
1. Dashboard → Project Settings → Domains
2. Add your domain (e.g., `myprompts.com`)
3. Update DNS records as shown

**For Railway (Backend):**
1. Dashboard → Environment → Settings
2. Add custom domain
3. Update DNS CNAME record

---

## 🗄️ Database Persistence

### Important: View Counts Won't Persist

Your current setup stores view counts in memory (Python dictionary). They'll reset when server restarts.

**To fix this:**

#### Option A: Use Database (Recommended)

1. Create a new model in `backend/prompts/models.py`:

```python
class PromptView(models.Model):
    prompt = models.ForeignKey(Prompt, on_delete=models.CASCADE)
    viewed_at = models.DateTimeField(auto_now_add=True)
```

2. Update `backend/prompts/views.py`:

```python
from .models import Prompt, PromptView

def prompt_detail(request, prompt_id):
    try:
        prompt = Prompt.objects.get(id=prompt_id)
        # Create view record
        PromptView.objects.create(prompt=prompt)
        # Count views
        view_count = PromptView.objects.filter(prompt=prompt).count()
    except Prompt.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Not found'}, status=404)
    
    return JsonResponse({
        'success': True,
        'data': {
            'id': prompt.id,
            'title': prompt.title,
            'content': prompt.content,
            'complexity': prompt.complexity,
            'created_at': prompt.created_at.isoformat(),
            'view_count': view_count
        }
    }, status=200)
```

3. Create migration:
```bash
python manage.py makemigrations
python manage.py migrate
```

#### Option B: Use Redis Cache

1. Add to requirements.txt:
```
django-redis==5.4.0
```

2. Update settings.py:
```python
CACHES = {
    'default': {
        'BACKEND': 'django_redis.cache.RedisCache',
        'LOCATION': os.environ.get('REDIS_URL', 'redis://127.0.0.1:6379/1'),
    }
}
```

---

## 🚀 Deployment Checklist

- [ ] Push code to GitHub
- [ ] Update API URLs to production URLs
- [ ] Set environment variables
- [ ] Configure CORS for new domains
- [ ] Test all features
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS
- [ ] Configure database backups
- [ ] Monitor error logs
- [ ] Set up email alerts for errors

---

## 📊 Monitoring & Logs

### Railway Logs
```
Dashboard → Project → View Logs
```

### Vercel Logs
```
Dashboard → Project → Deployments → View Logs
```

### Common Issues

| Issue | Solution |
|-------|----------|
| CORS errors | Update `CORS_ALLOWED_ORIGINS` in Django |
| API not found | Check `apiUrl` matches deployed backend |
| Static files missing | Run `python manage.py collectstatic` |
| Database errors | Check `DATABASE_URL` environment variable |

---

## 💰 Cost Estimate

### Free Tier Options
- **Vercel** (Frontend): Free
- **Railway** (Backend): $5/month + usage (free tier: 5GB storage)
- **PythonAnywhere**: Free tier available
- **Netlify**: Free

**Total**: $5-10/month or completely free with free tiers

### Paid Options (More Reliable)
- **DigitalOcean**: $5-20/month
- **AWS**: $0-50/month depending on usage
- **Heroku**: $7-50/month

---

## 📖 Step-by-Step Quick Deploy

**TL;DR - Quick version:**

1. **Create GitHub repo**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

2. **Deploy backend on Railway**
   - Create account on railway.app
   - Connect GitHub repo
   - Set environment variables
   - Done! (auto-deploys)

3. **Deploy frontend on Vercel**
   - Create account on vercel.com
   - Connect GitHub repo
   - Select `frontend` folder
   - Click Deploy

4. **Update API URL** in frontend to your Railway backend URL

5. **Done!** Your app is live 🎉

---

## 🆘 Need Help?

**Common Errors:**

**"ModuleNotFoundError"**
- Solution: Run `pip install -r requirements.txt` before deploying

**"Database connection error"**
- Solution: Check `DATABASE_URL` environment variable is set

**"CORS error"**
- Solution: Update `CORS_ALLOWED_ORIGINS` in Django settings

**"Cannot find module"**
- Solution: Ensure `npm install` runs before build

---

## 🎓 Learning Resources

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- Django Deployment: https://docs.djangoproject.com/en/4.2/howto/deployment/
- Angular Deployment: https://angular.io/guide/deployment

---

**Your application is ready for the world! 🚀**

Pick Option 1 (Railway + Vercel) for the easiest deployment experience.
