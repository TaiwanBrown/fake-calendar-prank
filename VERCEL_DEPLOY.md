# 🚀 Deploy to Vercel with Persistent Storage

## ✅ Fixed Issues
- ❌ CSV auto-download spam - **FIXED** (removed auto-download)
- ✅ Added Vercel KV (Redis) for persistent storage
- ✅ Data survives browser refresh
- ✅ Works across all devices

## 📋 Setup Steps

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Deploy to Vercel
```bash
vercel
```

Follow prompts:
- Set up and deploy? **Y**
- Which scope? Choose your account
- Link to existing project? **N**
- Project name? `anti-scammer-calendar`
- Directory? `./`
- Override settings? **N**

### 4. Set Up Vercel KV Storage

**In Vercel Dashboard:**
1. Go to your project
2. Click **Storage** tab
3. Click **Create Database**
4. Select **KV (Redis)**
5. Name it: `scammer-data`
6. Click **Create**
7. Click **Connect** to link to your project

**That's it!** Vercel automatically adds environment variables.

### 5. Deploy Again
```bash
vercel --prod
```

## 🎯 How It Works

### Local Testing (Before Deploy)
- Uses **localStorage** only
- Data in browser only
- Works offline

### After Vercel Deploy
- Saves to **Vercel KV** (Redis database)
- Data persists forever
- Works across all browsers/devices
- Falls back to localStorage if server down

## 📊 Data Flow

```
Scammer fills form
    ↓
JavaScript tracks data
    ↓
Saves to localStorage (backup)
    ↓
Sends to /api/track (Vercel function)
    ↓
Saves to Vercel KV (Redis)
    ↓
Admin loads from /api/get-data
    ↓
Shows in dashboard
```

## 🔧 Testing Locally

**Without Vercel:**
```bash
# Just open in browser
http://localhost:8000/schedule/mister-t-718.html
```
Uses localStorage only.

**With Vercel Dev:**
```bash
vercel dev
```
Then open: `http://localhost:3000`
Tests serverless functions locally.

## 📁 File Structure

```
anti-scammer-calendar/
├── api/
│   ├── track.js          # Saves data to Vercel KV
│   └── get-data.js       # Retrieves data from Vercel KV
├── schedule/
│   └── mister-t-718.html # Scammer trap
├── private/
│   └── admin.html        # Admin dashboard
├── index.html            # Decoy sign-in
├── shared-tracking.js    # Tracking logic
├── vercel.json           # Vercel config
└── package.json          # Dependencies

```

## 🎉 What You Get

### Free Tier Limits (Vercel KV)
- ✅ 256 MB storage
- ✅ 100,000 requests/month
- ✅ Unlimited projects
- ✅ Automatic SSL
- ✅ Global CDN

### Perfect For This Project
- Typical scammer data: ~2KB per attempt
- 256MB = ~128,000 scammer attempts
- 100K requests = plenty for tracking

## 🧪 Testing After Deploy

1. **Visit your Vercel URL**
   - Example: `https://anti-scammer-calendar.vercel.app`

2. **Go to scammer trap**
   - `https://your-url.vercel.app/schedule/mister-t-718.html`

3. **Fill out form**
   - Check browser console
   - Should see: "✅ Data saved to server"

4. **Check admin**
   - `https://your-url.vercel.app/private/admin.html`
   - Should see: "📊 Loading data from Vercel server"

## 🐛 Troubleshooting

### "Server unavailable" in console
- ✅ **Normal during local testing**
- Falls back to localStorage
- Will work after Vercel deploy

### No data in admin
- Check browser console for errors
- Verify Vercel KV is connected
- Try manual refresh button

### CSV still auto-downloading
- ✅ **Already fixed!**
- Only downloads when you click "Export CSV"

## 🔐 Security

### Admin Access
The `/private/admin.html` is just a folder name - not actually secure.

**To secure it:**
1. Vercel Dashboard → Project Settings
2. **Environment Variables** → Add:
   - `ADMIN_PASSWORD=your-secret-password`
3. Update `admin.html` to check password

**Or simpler:**
- Just don't share the admin URL
- Bookmark it for yourself only

## 💾 Data Backup

**Manual Export:**
- Click "Export CSV" in admin
- Downloads all data
- Open in Excel/Google Sheets

**Automatic Backup:**
- Vercel KV has automatic backups
- Data is replicated globally
- Very reliable

## 🎯 Next Steps

1. Deploy to Vercel
2. Set up KV database
3. Test the scammer trap
4. Share trap URL with scammers
5. Watch data roll in!

---

**Your data is now persistent and survives forever!** 🎉
