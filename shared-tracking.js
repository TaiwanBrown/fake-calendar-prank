// Global state
let selectedDate = '';
let selectedTime = '';
let formData = {};
let currentMonth = new Date();
let captchaAnswer = 0;

// Mouse tracking
let mouseMovements = [];
let lastMouseTime = Date.now();
let totalMouseDistance = 0;
let pageLoadTime = Date.now();
let timeOnPage = 0;

// Initialize calendar
document.addEventListener('DOMContentLoaded', function() {
    renderCalendar();
    trackVisitor('page_load');
    initMouseTracking();
    
    // Update time on page every second
    setInterval(() => {
        timeOnPage = Math.floor((Date.now() - pageLoadTime) / 1000);
    }, 1000);
});

// Mouse tracking
function initMouseTracking() {
    let lastX = 0, lastY = 0;
    
    document.addEventListener('mousemove', function(e) {
        const now = Date.now();
        const timeDiff = now - lastMouseTime;
        
        // Only track every 100ms to avoid too much data
        if (timeDiff > 100) {
            const distance = Math.sqrt(
                Math.pow(e.clientX - lastX, 2) + 
                Math.pow(e.clientY - lastY, 2)
            );
            
            totalMouseDistance += distance;
            
            mouseMovements.push({
                x: e.clientX,
                y: e.clientY,
                time: now - pageLoadTime
            });
            
            // Keep only last 100 movements to avoid memory issues
            if (mouseMovements.length > 100) {
                mouseMovements.shift();
            }
            
            lastX = e.clientX;
            lastY = e.clientY;
            lastMouseTime = now;
        }
    });
    
    // Track clicks
    document.addEventListener('click', function(e) {
        console.log('Click at:', e.clientX, e.clientY);
    });
}

// Calendar functions
function renderCalendar() {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    // Update month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    
    // Clear calendar
    const calendarDays = document.getElementById('calendarDays');
    calendarDays.innerHTML = '';
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day disabled';
        calendarDays.appendChild(emptyDay);
    }
    
    // Generate some random blocked dates to look realistic
    const blockedDates = new Set();
    const numBlocked = Math.floor(Math.random() * 5) + 3; // 3-7 blocked dates
    for (let i = 0; i < numBlocked; i++) {
        const randomDay = Math.floor(Math.random() * daysInMonth) + 1;
        const randomDate = new Date(year, month, randomDay);
        if (randomDate > today) {
            blockedDates.add(randomDay);
        }
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const currentDate = new Date(year, month, day);
        const isPast = currentDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isToday = currentDate.toDateString() === today.toDateString();
        const isBlocked = blockedDates.has(day);
        
        if (isPast || isBlocked) {
            dayElement.classList.add('disabled');
            if (isBlocked) {
                dayElement.style.opacity = '0.4';
                dayElement.title = 'Fully booked';
            }
        } else {
            if (isToday) {
                dayElement.classList.add('today');
            }
            
            dayElement.addEventListener('click', function() {
                selectDate(year, month, day);
            });
        }
        
        calendarDays.appendChild(dayElement);
    }
}

function selectDate(year, month, day) {
    // Format date
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    selectedDate = dateStr;
    
    // Update visual selection
    document.querySelectorAll('.calendar-day').forEach(el => {
        el.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // Show time selection
    document.getElementById('timeSelection').classList.remove('hidden');
    trackVisitor('date_selected', { date: selectedDate });
}

// Month navigation
document.getElementById('prevMonth').addEventListener('click', function() {
    currentMonth.setMonth(currentMonth.getMonth() - 1);
    renderCalendar();
});

document.getElementById('nextMonth').addEventListener('click', function() {
    currentMonth.setMonth(currentMonth.getMonth() + 1);
    renderCalendar();
});

// Time slot selection with random blocking
document.querySelectorAll('.time-slot').forEach((button, index) => {
    // Randomly block 1-2 time slots
    if (Math.random() < 0.25) {
        button.disabled = true;
        button.classList.add('opacity-40', 'cursor-not-allowed');
        button.classList.remove('hover:border-blue-500');
        button.title = 'Unavailable';
        return;
    }
    
    button.addEventListener('click', function() {
        if (this.disabled) return;
        
        // Remove previous selection
        document.querySelectorAll('.time-slot').forEach(btn => {
            btn.classList.remove('border-blue-500', 'bg-blue-50', 'text-blue-700');
            btn.classList.add('border-gray-200');
        });

        // Add selection to clicked button
        this.classList.remove('border-gray-200');
        this.classList.add('border-blue-500', 'bg-blue-50', 'text-blue-700');
        
        selectedTime = this.textContent.trim();
        document.getElementById('contactInfo').classList.remove('hidden');
        
        trackVisitor('time_selected', { date: selectedDate, time: selectedTime });
    });
});

// Show CAPTCHA when all fields are filled
document.getElementById('nameInput').addEventListener('input', checkFormCompletion);
document.getElementById('emailInput').addEventListener('input', checkFormCompletion);

function checkFormCompletion() {
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    
    if (name && email && selectedTime) {
        generateCaptcha();
        document.getElementById('captchaSection').classList.remove('hidden');
    }
}

function generateCaptcha() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    captchaAnswer = num1 + num2;
    document.getElementById('captchaQuestion').textContent = `${num1} + ${num2}`;
}

// Validate CAPTCHA and show submit button
document.getElementById('captchaInput').addEventListener('input', function() {
    const userAnswer = parseInt(this.value);
    if (userAnswer === captchaAnswer) {
        document.getElementById('submitSection').classList.remove('hidden');
        trackVisitor('captcha_solved', { correct: true });
    }
});

// Form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate CAPTCHA one more time
    const userAnswer = parseInt(document.getElementById('captchaInput').value);
    if (userAnswer !== captchaAnswer) {
        alert('Please solve the CAPTCHA correctly');
        return;
    }
    
    // Collect form data
    formData = {
        name: document.getElementById('nameInput').value,
        email: document.getElementById('emailInput').value,
        company: document.getElementById('companyInput').value,
        phone: document.getElementById('phoneInput').value,
        message: document.getElementById('messageInput').value,
        date: selectedDate,
        time: selectedTime
    };

    // Track booking attempt
    trackVisitor('booking_attempt', formData);

    // Show confirmation
    showConfirmation();
});

function showConfirmation() {
    // Fill confirmation details
    document.getElementById('confirmDate').textContent = selectedDate;
    document.getElementById('confirmTime').textContent = selectedTime;
    document.getElementById('confirmName').textContent = formData.name;
    document.getElementById('confirmEmail').textContent = formData.email;
    document.getElementById('confirmEmail2').textContent = formData.email;

    // Show modal
    document.getElementById('confirmationModal').classList.remove('hidden');

    // After 3 seconds, show unavailable
    setTimeout(() => {
        document.getElementById('confirmationModal').classList.add('hidden');
        showUnavailable();
    }, 3000);
}

function showUnavailable() {
    document.getElementById('unavailableModal').classList.remove('hidden');
    trackVisitor('time_unavailable', { ...formData, reason: 'just_booked' });
}

// Try again button
document.getElementById('tryAgainBtn').addEventListener('click', function() {
    document.getElementById('unavailableModal').classList.add('hidden');
    
    // Reset form
    document.getElementById('bookingForm').reset();
    document.getElementById('timeSelection').classList.add('hidden');
    document.getElementById('contactInfo').classList.add('hidden');
    document.getElementById('captchaSection').classList.add('hidden');
    document.getElementById('submitSection').classList.add('hidden');
    
    // Reset calendar selection
    document.querySelectorAll('.calendar-day').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Reset time slot selection
    document.querySelectorAll('.time-slot').forEach(btn => {
        btn.classList.remove('border-blue-500', 'bg-blue-50', 'text-blue-700');
        btn.classList.add('border-gray-200');
    });

    // Reset CAPTCHA
    document.getElementById('captchaInput').value = '';
    captchaAnswer = 0;

    selectedDate = '';
    selectedTime = '';
    formData = {};
    
    trackVisitor('try_again');
});

// Tracking function
async function trackVisitor(action, data = {}) {
    try {
        // Check honeypot
        const honeypotField = document.getElementById('website');
        const isBot = honeypotField && honeypotField.value !== '';
        
        // Get visitor info
        const visitorInfo = {
            action,
            data,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            language: navigator.language,
            screenResolution: `${screen.width}x${screen.height}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            referrer: document.referrer,
            url: window.location.href,
            // New tracking data
            timeOnPage: timeOnPage,
            mouseDistance: Math.round(totalMouseDistance),
            mouseMovements: mouseMovements.length,
            isBot: isBot,
            honeypotValue: isBot ? honeypotField.value : null
        };

        // Get IP and location (using free service)
        try {
            console.log('🔍 Attempting IP lookup...');
            const ipResponse = await fetch('https://ipapi.co/json/', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            console.log('IP API Response status:', ipResponse.status);
            
            if (ipResponse.ok) {
                const ipData = await ipResponse.json();
                console.log('IP Data received:', ipData);
                
                visitorInfo.ip = ipData.ip;
                visitorInfo.location = {
                    country: ipData.country_name,
                    country_code: ipData.country_code,
                    city: ipData.city,
                    region: ipData.region,
                    region_code: ipData.region_code,
                    postal: ipData.postal,
                    latitude: ipData.latitude,
                    longitude: ipData.longitude,
                    timezone: ipData.timezone,
                    isp: ipData.org,
                    asn: ipData.asn,
                    continent: ipData.continent_code,
                    currency: ipData.currency,
                    languages: ipData.languages
                };
                console.log('✅ IP tracking successful:', visitorInfo.ip);
            } else {
                console.warn('⚠️ IP API returned status:', ipResponse.status);
                // Try alternative service
                try {
                    const altResponse = await fetch('https://api.ipify.org?format=json');
                    if (altResponse.ok) {
                        const altData = await altResponse.json();
                        visitorInfo.ip = altData.ip;
                        console.log('✅ IP from fallback service:', visitorInfo.ip);
                    }
                } catch (altError) {
                    console.log('Fallback IP lookup also failed:', altError);
                }
            }
        } catch (ipError) {
            console.error('❌ IP lookup failed:', ipError);
            // Try one more fallback
            try {
                const simpleResponse = await fetch('https://api.ipify.org?format=json');
                if (simpleResponse.ok) {
                    const simpleData = await simpleResponse.json();
                    visitorInfo.ip = simpleData.ip;
                    console.log('✅ IP from simple fallback:', visitorInfo.ip);
                }
            } catch (finalError) {
                console.error('All IP lookup methods failed');
            }
        }

        // Store in localStorage (for local testing)
        let attempts = JSON.parse(localStorage.getItem('bookingAttempts') || '[]');
        attempts.push(visitorInfo);
        localStorage.setItem('bookingAttempts', JSON.stringify(attempts));

        // Send to Vercel serverless function
        try {
            const response = await fetch('/api/track', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(visitorInfo)
            });
            
            if (response.ok) {
                console.log('✅ Data saved to server');
            } else {
                console.warn('⚠️ Server save failed, using localStorage only');
            }
        } catch (serverError) {
            console.log('⚠️ Server unavailable, using localStorage only');
        }

        console.log('✅ Tracking data saved:', visitorInfo);
        console.log('📦 Total records in storage:', attempts.length);

        // For demo, show tracking in console
        if (action === 'booking_attempt') {
            console.log('🎯 Scammer detected!', visitorInfo);
            console.log('💾 Data stored successfully. Check admin portal!');
        }

    } catch (error) {
        console.log('Tracking error:', error);
    }
}

// Add some fake loading states to make it more realistic
document.addEventListener('DOMContentLoaded', function() {
    // Simulate some "real-time" updates
    setInterval(() => {
        const times = document.querySelectorAll('.time-slot');
        const randomTime = times[Math.floor(Math.random() * times.length)];
        if (Math.random() > 0.8) {
            randomTime.style.opacity = '0.5';
            setTimeout(() => {
                randomTime.style.opacity = '1';
            }, 2000);
        }
    }, 5000);
});
