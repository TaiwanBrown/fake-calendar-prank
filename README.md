# 🎯 Anti-Scammer Calendar

A fake online calendar booking system designed to prank scammers. When scammers try to book a meeting, they go through the entire process only to be told at the end that the time slot is "unavailable." Meanwhile, you collect all their information and behavior data.

## ✨ Features

### 🎭 Scammer Trap
- **Interactive calendar** with realistic blocked dates
- **Time slot selection** with some slots unavailable
- **Contact form** with validation
- **CAPTCHA verification** to seem legitimate
- **"Gotcha" moment** - time becomes unavailable after booking

### 🕵️ Advanced Tracking
- **IP address & geolocation** (city, country, ISP, coordinates)
- **Mouse movement tracking** (distance, movements, heatmap data)
- **Time on page** tracking
- **Bot detection** via honeypot field
- **Browser fingerprinting** (user agent, screen size, timezone, language)
- **Complete form data** (name, email, company, phone, message)

### 📊 Admin Dashboard
- **Real-time statistics** (total attempts, unique visitors, gotcha rate)
- **Detailed analytics** (activity by hour, action distribution)
- **Bot vs Human detection**
- **Expandable row details** - click any row to see all captured data
- **Clickable IP addresses** - opens IP lookup site
- **GPS coordinates** - opens Google Maps
- **CSV export** - download all data
- **Auto-refresh** every 5 seconds

### 🎨 Decoy Pages
- **Root page** (`/`) - Fake sign-in page to catch snooping
- **Scammer trap** (`/schedule/mister-t-718.html`) - The actual calendar
- **Admin portal** (`/private/admin.html`) - Your analytics dashboard

## 🚀 Quick Start

### Local Testing

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd anti-scammer-calendar
   ```

2. **Open in browser**
   - Just open `index.html` in your browser
   - Or use a local server:
     ```bash
     # Python
     python -m http.server 8000
     
     # Node.js
     npx http-server
     ```

3. **Test the trap**
   - Scammer page: `http://localhost:8000/schedule/mister-t-718.html`
   - Admin dashboard: `http://localhost:8000/private/admin.html`
   - Decoy sign-in: `http://localhost:8000/`

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set up Vercel KV Storage**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your project
   - Go to **Storage** tab
   - Click **Create Database** → **KV**
   - Name it `scammer-data`
   - Click **Connect** to link to your project

5. **Deploy to production**
   ```bash
   vercel --prod
   ```

## 📁 Project Structure

```
anti-scammer-calendar/
├── api/
│   ├── track.js          # Serverless function to save data
│   └── get-data.js       # Serverless function to retrieve data
├── schedule/
│   └── mister-t-718.html # Main scammer trap page
├── private/
│   └── admin.html        # Admin analytics dashboard
├── index.html            # Decoy sign-in page
├── shared-tracking.js    # Tracking logic (mouse, time, IP, etc.)
├── vercel.json           # Vercel configuration
├── package.json          # Dependencies
└── .gitignore            # Git ignore file
```

## 🎯 How to Use

### Send Scammers the Trap Link
Share this URL with scammers:
```
https://your-domain.vercel.app/schedule/mister-t-718.html
```

The obscure filename (`mister-t-718`) makes it look like a legitimate booking link.

### Monitor Activity
Access your admin dashboard:
```
https://your-domain.vercel.app/private/admin.html
```

**Bookmark this URL** - don't share it publicly!

### What Scammers See
1. Professional calendar interface
2. Some dates/times blocked (looks busy)
3. Contact form with validation
4. CAPTCHA to solve
5. "Meeting Scheduled!" confirmation
6. 3 seconds later... "Oh no! That time slot was just booked"
7. Option to try again (infinite loop of disappointment)

### What You See
- Every action they take
- Their IP address and exact location
- How long they spent on the page
- How much they moved their mouse
- Whether they're a bot or human
- All their contact information
- Complete browser fingerprint

## 📊 Data Captured

### Personal Information
- Name, Email, Company, Phone
- Message/business goals
- Selected date and time

### Technical Data
- IP address (clickable link to lookup)
- GPS coordinates (clickable Google Maps link)
- Country, City, Region, Postal Code
- ISP, ASN, Continent
- Timezone, Currency, Languages

### Behavior Tracking
- Time spent on page (seconds)
- Mouse distance traveled (pixels)
- Number of mouse movements
- Bot detection (honeypot field)
- Browser fingerprint
- Screen resolution
- User agent
- Referrer

## 🤖 Bot Detection

The honeypot field catches automated bots:
- Hidden field invisible to humans
- Bots often auto-fill ALL fields
- If filled, visitor is flagged as "🤖 BOT DETECTED"
- Shows in admin dashboard with red warning

## 🔒 Security & Privacy

### Admin Access
The `/private/` folder is just a name - not actually secure by default.

**To secure it:**
- Don't share the admin URL
- Bookmark it for yourself only
- Or add password protection via Vercel environment variables

### Data Storage
- **Local testing**: Data stored in browser localStorage
- **Vercel deployment**: Data stored in Vercel KV (Redis)
- **Free tier**: 256MB storage, 100K requests/month
- **Persistent**: Data survives forever

### GDPR Compliance
This is for pranking scammers, not legitimate users. If you use this for legitimate purposes:
- Add privacy policy
- Add cookie consent
- Add data deletion requests
- Comply with local laws

## 🎨 Customization

### Change Branding
Edit `schedule/mister-t-718.html`:
```html
<h1>Your Company Name</h1>
<p>Your Tagline</p>
```

### Change Blocked Dates
Edit `shared-tracking.js`:
```javascript
const numBlocked = Math.floor(Math.random() * 5) + 3; // 3-7 blocked dates
```

### Change Time Slots
Edit `schedule/mister-t-718.html`:
```html
<button class="time-slot">9:00 AM</button>
<!-- Add more time slots -->
```

### Change Unavailable Message
Edit `schedule/mister-t-718.html`:
```html
<h2>Oh no! That time slot was just booked.</h2>
<p>Your custom message here</p>
```

## 📈 Analytics Insights

### Activity by Hour
- Bar chart showing when scammers are most active
- 24-hour breakdown
- Identify peak scammer hours

### Action Distribution
- Percentage breakdown of all actions
- See where scammers drop off
- Track conversion funnel

### Bot vs Human Stats
- Count of real visitors vs bots
- Average time on page
- Mouse movement patterns

## 🐛 Troubleshooting

### Data not showing in admin
- Check browser console for errors
- Verify Vercel KV is connected
- Try manual refresh button
- Check localStorage: `localStorage.getItem('bookingAttempts')`

### IP address not captured
- IP lookup API might be rate-limited
- Check console for "IP lookup failed"
- Fallback services will retry
- IP will be captured eventually

### "Server unavailable" message
- Normal during local testing
- Falls back to localStorage
- Will work after Vercel deployment

## 🎉 Success Stories

Track your success:
- **Total Attempts**: How many scammers tried to book
- **Gotcha Rate**: Percentage who saw "unavailable" message
- **Bot Detection**: How many automated attempts
- **Geographic Data**: Where scammers are located
- **Time Patterns**: When they're most active

## 📝 License

MIT License - Use however you want!

## ⚠️ Disclaimer

This tool is designed for pranking scammers who contact you unsolicited. Use responsibly and ethically. The author is not responsible for misuse.

## 🤝 Contributing

Pull requests welcome! Ideas for improvements:
- Email notifications
- More analytics charts
- Screenshot detection
- Multiple trap variations
- Heatmap visualization

## 📧 Support

Found a bug? Have a feature request? Open an issue!

---

**Happy scammer pranking!** 🎯🎉
