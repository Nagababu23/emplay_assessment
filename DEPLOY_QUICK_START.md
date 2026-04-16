# 🚀 Quick Deployment Checklist

Follow these steps to deploy your AI Prompt Library to production.

---

## Step 1: Prepare Your Code (5 minutes)

### ✅ Update API URL (Frontend)

Edit: `frontend/src/app/services/prompt.service.ts`

Change:
```typescript
private apiUrl = 'http://localhost:8000/prompts';
```

To use the environment:
```typescript
import { environment } from '../../../environments/environment';

private apiUrl = environment.apiUrl + '/prompts';
```

### ✅ Verify Environment Files Exist

Check these files exist:
- `frontend/src/environments/environment.ts` ✅
- `frontend/src/environments/environment.prod.ts` ✅

### ✅ Create GitHub Repository

```bash
cd c:\Users\91944\Downloads\asss
git init
git add .
git commit -m "Initial commit: AI Prompt Library"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-prompt-library.git
git push -u origin main
```

---

## Step 2: Deploy Backend on Railway (10 minutes)

### 1️⃣ Create Railway Account
- Go to https://railway.app
- Sign up with GitHub
- Click "New Project"

### 2️⃣ Deploy
- Select "Deploy from GitHub repo"
- Choose your `ai-prompt-library` repository
- In settings: Set "Root Directory" to `backend`
- Click "Deploy"

### 3️⃣ Add Environment Variables
In Railway Dashboard → Variables:

```
DEBUG=False
SECRET_KEY=generate-a-random-secret-key-here (use Django's get_random_secret_key())
ALLOWED_HOSTS=*.railway.app
CORS_ALLOWED_ORIGINS=https://your-vercel-frontend.vercel.app
```

### 4️⃣ Add PostgreSQL Database (Optional but Recommended)
- Click "Add Plugin"
- Select "PostgreSQL"
- Railway auto-generates `DATABASE_URL`

### 5️⃣ Get Your Backend URL
- Railway Dashboard shows: `https://your-project-xyz.up.railway.app`
- Save this URL! You'll need it next.

**Expected Result:**
```
✅ Backend running at: https://your-project-xyz.up.railway.app
✅ Database connected
```

---

## Step 3: Deploy Frontend on Vercel (5 minutes)

### 1️⃣ Create Vercel Account
- Go to https://vercel.com
- Sign up with GitHub

### 2️⃣ Import Project
- Click "Add New" → "Project"
- Select your GitHub repository
- Click "Import"

### 3️⃣ Configure
- **Framework Preset**: Angular
- **Root Directory**: `frontend`
- **Build Command**: `ng build`
- **Output Directory**: `dist/ai-prompt-library`

### 4️⃣ Add Environment Variables
- **Key**: `NG_APP_API_URL`
- **Value**: Your Railway backend URL (from Step 2)
  Example: `https://your-project-xyz.up.railway.app`

### 5️⃣ Deploy
- Click "Deploy"
- Wait 2-3 minutes for deployment

**Expected Result:**
```
✅ Frontend running at: https://your-project-xyz.vercel.app
✅ Connected to backend at: https://your-project-xyz.up.railway.app
```

---

## Step 4: Verify Everything Works

### ✅ Frontend Loads
- Open: https://your-project-xyz.vercel.app
- Should see the prompt list page
- No CORS errors in console

### ✅ Can Create Prompts
- Click "Create New Prompt"
- Fill form and submit
- Should see success message

### ✅ Can View Prompts
- Click on any prompt to view details
- Should see view count increment

### ✅ Backend API Works
- Open: https://your-project-xyz.up.railway.app/prompts/
- Should see JSON response with all prompts

---

## Step 5: Setup Custom Domain (Optional)

### For Frontend (Vercel)
1. Go to Vercel Dashboard → Project Settings → Domains
2. Add your domain (e.g., `myprompts.com`)
3. Update DNS CNAME as shown in Vercel

### For Backend (Railway)
1. Go to Railway Dashboard → Project Settings
2. Add custom domain
3. Update DNS CNAME

---

## 🔐 Security Checklist

Before going live:

- [ ] Change `SECRET_KEY` in Django
- [ ] Set `DEBUG=False` in production
- [ ] Configure `ALLOWED_HOSTS` properly
- [ ] Update `CORS_ALLOWED_ORIGINS` with your frontend domain
- [ ] Use strong database password
- [ ] Enable HTTPS (both platforms do this by default)
- [ ] Keep environment variables secret
- [ ] Don't commit `.env` files to git

---

## 📊 Common Issues & Solutions

### ❌ "Cannot find module '@angular/platform-browser'"
**Solution**: Push backend must use correct root directory

### ❌ "CORS error in console"
**Solution**: Update `CORS_ALLOWED_ORIGINS` in Railway variables

### ❌ "API returns 500 error"
**Solution**: Check Railway logs for Django errors

### ❌ "Database connection failed"
**Solution**: Verify `DATABASE_URL` is set correctly in Railway

### ❌ "Static files not loading"
**Solution**: Railway handles this automatically with Gunicorn

---

## 📈 Monitoring After Deployment

### View Logs
- **Railway**: Dashboard → Project → Logs
- **Vercel**: Dashboard → Deployments → View Logs

### Monitor Performance
- **Railway**: CPU, Memory, Network usage
- **Vercel**: Build logs, Edge function performance

### Setup Alerts (Optional)
- Railway: Settings → Notifications
- Vercel: Settings → Alerts

---

## 🎉 You're Live!

Your application is now live on the internet! 🚀

**Share your URLs:**
- Frontend: `https://your-project-xyz.vercel.app`
- Backend: `https://your-project-xyz.up.railway.app`

---

## 📝 Next Steps

1. Test all features thoroughly
2. Share with friends/colleagues
3. Collect feedback
4. Add more features
5. Consider database persistence for view counts
6. Add user authentication
7. Monitor logs regularly

---

## 💰 Cost

- **Vercel (Frontend)**: Free
- **Railway (Backend)**: $5/month + usage
- **PostgreSQL**: Included with Railway
- **Total**: ~$5-10/month

---

## 🆘 Need More Help?

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment guide.

**You did it! Your app is on the internet! 🎊**
