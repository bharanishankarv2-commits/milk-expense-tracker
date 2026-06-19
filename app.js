// ==========================================================================
// Translations and Localization Dictionary
// ==========================================================================
const translations = {
    en: {
        "app-title": "Milk Expense Tracker",
        "today-status-title": "Today's Purchase",
        "quantity": "Quantity",
        "amount": "Amount",
        "liters-abbr": "L",
        "quick-log-btn-text": "Log Purchase",
        "log-purchase": "Log Milk Purchase",
        "edit-purchase": "Edit Milk Purchase",
        "date": "Date",
        "qty-liters": "Quantity (Liters)",
        "price-per-liter": "Price per Liter (₹)",
        "cancel": "Cancel",
        "save": "Save Purchase",
        "update": "Update Purchase",
        "dashboard-overview": "Dashboard Overview",
        "total-liters-month": "Total Liters (Month)",
        "total-spent-month": "Total Spent (Month)",
        "avg-daily-expense": "Avg Daily Expense",
        "weekly-expense": "Weekly Expense",
        "monthly-expense": "Monthly Expense",
        "yearly-expense": "Yearly Expense",
        "calendar-view": "Calendar View",
        "purchase-history": "Purchase History",
        "monthly-report-btn": "Monthly Report",
        "th-date": "Date",
        "th-qty": "Quantity",
        "th-price": "Price/L",
        "th-total": "Total",
        "th-actions": "Actions",
        "no-history-entries": "No history entries found.",
        "generate-report-title": "Monthly Expense Report",
        "select-month-lbl": "Select Month:",
        "export-csv": "Export to CSV",
        "print-report": "Print Report",
        "save-success": "Purchase logged successfully!",
        "delete-success": "Purchase deleted successfully!",
        "confirm-delete": "Are you sure you want to delete this purchase?",
        "no-purchase-today": "No purchase logged for today.",
        "report-for": "Milk Expense Report for",
        "total-liters": "Total Liters",
        "total-amount": "Total Amount",
        "avg-price": "Avg Price / L",
        "days-purchased": "Days Purchased",
        "daily-average": "Daily Average",
        "weekdays": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        "months": [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ]
    },
    ta: {
        "app-title": "பால் செலவு கண்காணிப்பாளர்",
        "today-status-title": "இன்றைய கொள்முதல்",
        "quantity": "அளவு",
        "amount": "தொகை",
        "liters-abbr": "லி",
        "quick-log-btn-text": "பதிவு செய்",
        "log-purchase": "பால் கொள்முதல் பதிவு",
        "edit-purchase": "பதிவைத் திருத்து",
        "date": "தேதி",
        "qty-liters": "பால் அளவு (லிட்டர்)",
        "price-per-liter": "லிட்டர் விலை (₹)",
        "cancel": "ரத்து செய்",
        "save": "சேமிக்க",
        "update": "பதிவை மாற்று",
        "dashboard-overview": "கண்காணிப்பு பலகை",
        "total-liters-month": "மொத்த லிட்டர் (மாதம்)",
        "total-spent-month": "மொத்த செலவு (மாதம்)",
        "avg-daily-expense": "சராசரி தினசரி செலவு",
        "weekly-expense": "வாராந்திர செலவு",
        "monthly-expense": "மாதாந்திர செலவு",
        "yearly-expense": "வருடாந்திர செலவு",
        "calendar-view": "நாட்காட்டி காட்சி",
        "purchase-history": "கொள்முதல் வரலாறு",
        "monthly-report-btn": "மாதாந்திர அறிக்கை",
        "th-date": "தேதி",
        "th-qty": "பால் அளவு",
        "th-price": "லிட்டர் விலை",
        "th-total": "மொத்தம்",
        "th-actions": "செயல்கள்",
        "no-history-entries": "கொள்முதல் வரலாறு எதுவும் இல்லை.",
        "generate-report-title": "மாதாந்திர செலவு அறிக்கை",
        "select-month-lbl": "மாதத்தைத் தேர்ந்தெடுக்கவும்:",
        "export-csv": "CSV-க்கு ஏற்றுமதி",
        "print-report": "அச்சிடு",
        "save-success": "கொள்முதல் வெற்றிகரமாக சேமிக்கப்பட்டது!",
        "delete-success": "பதிவு வெற்றிகரமாக நீக்கப்பட்டது!",
        "confirm-delete": "இந்தப் பதிவை நிச்சயமாக நீக்க விரும்புகிறீர்களா?",
        "no-purchase-today": "இன்று கொள்முதல் எதுவும் பதிவு செய்யப்படவில்லை.",
        "report-for": "பால் செலவு அறிக்கை -",
        "total-liters": "மொத்த லிட்டர்",
        "total-amount": "மொத்த தொகை",
        "avg-price": "சராசரி விலை / லி",
        "days-purchased": "கொள்முதல் நாட்கள்",
        "daily-average": "தினசரி சராசரி",
        "weekdays": ["ஞா", "தி", "செ", "பு", "வி", "வெ", "ச"],
        "months": [
            "ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்",
            "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"
        ]
    }
};

// ==========================================================================
// Application State & Configuration
// ==========================================================================
let currentLang = localStorage.getItem("milk_tracker_lang") || "en";
let currentTheme = localStorage.getItem("milk_tracker_theme") || "dark";
let entries = JSON.parse(localStorage.getItem("milk_tracker_entries")) || [];

// Calendar active view context
let calendarYear = new Date().getFullYear();
let calendarMonth = new Date().getMonth(); // 0-indexed

// Selected date on calendar (defaults to today)
let selectedDateStr = getLocalDateString(new Date());

// ==========================================================================
// Helper Functions
// ==========================================================================

// Safely format local date as YYYY-MM-DD
function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Convert YYYY-MM-DD string to local Date object without time shifts
function parseDateString(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
}

// Format currency
function formatCurrency(amount) {
    return `₹${parseFloat(amount).toFixed(2)}`;
}

// Save to LocalStorage
function saveEntries() {
    localStorage.setItem("milk_tracker_entries", JSON.stringify(entries));
}

// Show Toast message
function showToast(messageKey, isDirectText = false) {
    const toast = document.getElementById("toast");
    const message = isDirectText ? messageKey : translations[currentLang][messageKey] || messageKey;
    toast.textContent = message;
    toast.classList.remove("hidden");
    
    // Smooth fade out after 3 seconds
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}

// ==========================================================================
// Localization Handler
// ==========================================================================
function updateLanguageUI() {
    // 1. Static text elements with data-key attributes
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (translations[currentLang][key]) {
            if (el.tagName === "INPUT" && el.type === "submit") {
                el.value = translations[currentLang][key];
            } else {
                // If it contains inner HTML badges (like in Today's Quantity)
                // we should only update text or handle accordingly.
                if (key === "quantity" || key === "amount") {
                    // Update label portion keeping other layouts if needed, but here simple replacement is fine.
                    el.textContent = translations[currentLang][key];
                } else if (key === "quick-log-btn-text" || key === "save" || key === "cancel" || key === "update") {
                    el.textContent = translations[currentLang][key];
                } else {
                    el.textContent = translations[currentLang][key];
                }
            }
        }
    });

    // Update specific placeholders
    document.getElementById("entry-qty").placeholder = currentLang === "en" ? "e.g. 1.5" : "உதா. 1.5";
    document.getElementById("entry-price").placeholder = currentLang === "en" ? "e.g. 50" : "உதா. 50";

    // Toggle button label
    document.getElementById("lang-label").textContent = currentLang === "en" ? "தமிழ்" : "English";
    
    // Update calendar week labels
    renderCalendarWeekdays();
    
    // Refresh elements that are rendered dynamically
    renderCalendar();
    updateDashboard();
    renderHistory();
    updateTodayStatus();
}

// ==========================================================================
// Theme Handler
// ==========================================================================
function updateThemeUI() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    const themeBtnIcon = document.getElementById("theme-icon");
    if (currentTheme === "dark") {
        themeBtnIcon.textContent = "☀️";
    } else {
        themeBtnIcon.textContent = "🌙";
    }
}

// ==========================================================================
// Calculation Logic
// ==========================================================================
function updateDashboard() {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonthNum = today.getMonth(); // 0-indexed
    const todayStr = getLocalDateString(today);

    // Filter calculations
    let monthlyLiters = 0;
    let monthlySpent = 0;
    let monthlyLoggedDaysCount = 0;
    let monthlyUniqueDays = new Set();

    let weeklySpent = 0;
    let monthlyTotalSpent = 0; // matching calendar month
    let yearlySpent = 0;

    // Rolling 7 days dates
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 6);
    sevenDaysAgo.setHours(0,0,0,0);

    entries.forEach(entry => {
        const entryDate = parseDateString(entry.date);
        const entryAmt = entry.qty * entry.price;

        // Current calendar year
        if (entryDate.getFullYear() === currentYear) {
            yearlySpent += entryAmt;
        }

        // Current calendar month
        if (entryDate.getFullYear() === currentYear && entryDate.getMonth() === currentMonthNum) {
            monthlyLiters += parseFloat(entry.qty);
            monthlySpent += entryAmt;
            monthlyUniqueDays.add(entry.date);
        }

        // Rolling weekly (last 7 days)
        if (entryDate >= sevenDaysAgo && entryDate <= today) {
            weeklySpent += entryAmt;
        }

        // Monthly breakdown matches calendar month (which could be different from today's month)
        if (entryDate.getFullYear() === currentYear && entryDate.getMonth() === currentMonthNum) {
            monthlyTotalSpent += entryAmt;
        }
    });

    // Populate general dashboard stats
    document.getElementById("dash-month-liters").textContent = `${monthlyLiters.toFixed(2)} ${translations[currentLang]["liters-abbr"]}`;
    document.getElementById("dash-month-spent").textContent = formatCurrency(monthlySpent);

    // Calculate Average Daily Expense (Monthly spent / days elapsed in current month)
    let daysToDivide = today.getDate(); // current day of the month
    if (monthlyUniqueDays.size > 0) {
        // Option A: divide by elapsed days so far (e.g. June 19th -> divide by 19)
        // Option B: divide by number of days actually logged (active consumption)
        // Let's divide by elapsed days so far to get a correct daily average across the month.
        const avg = monthlySpent / daysToDivide;
        document.getElementById("dash-avg-daily").textContent = formatCurrency(avg);
    } else {
        document.getElementById("dash-avg-daily").textContent = formatCurrency(0);
    }

    // Populate bottom breakdown items
    document.getElementById("weekly-total").textContent = formatCurrency(weeklySpent);
    document.getElementById("monthly-total").textContent = formatCurrency(monthlySpent);
    document.getElementById("yearly-total").textContent = formatCurrency(yearlySpent);
}

// Update "Today's Purchase" display card
function updateTodayStatus() {
    const todayStr = getLocalDateString(new Date());
    document.getElementById("today-date-badge").textContent = todayStr;

    const todayEntry = entries.find(e => e.date === todayStr);
    if (todayEntry) {
        document.getElementById("today-qty").innerHTML = `${parseFloat(todayEntry.qty).toFixed(2)} <span class="unit">${translations[currentLang]["liters-abbr"]}</span>`;
        document.getElementById("today-amt").textContent = formatCurrency(todayEntry.qty * todayEntry.price);
        document.getElementById("quick-log-btn").textContent = translations[currentLang]["edit-purchase"];
        document.getElementById("quick-log-btn").classList.replace("btn-secondary", "btn-outline");
    } else {
        document.getElementById("today-qty").innerHTML = `0.0 <span class="unit">${translations[currentLang]["liters-abbr"]}</span>`;
        document.getElementById("today-amt").textContent = formatCurrency(0);
        document.getElementById("quick-log-btn").textContent = translations[currentLang]["quick-log-btn-text"];
        document.getElementById("quick-log-btn").classList.replace("btn-outline", "btn-secondary");
    }
}

// ==========================================================================
// Form Management & CRUD operations
// ==========================================================================
function resetForm() {
    document.getElementById("entry-id").value = "";
    document.getElementById("entry-date").value = selectedDateStr;
    
    // Set quantity back to empty or default 1
    document.getElementById("entry-qty").value = "";
    
    // Auto-fill price with the last entered price across all entries
    if (entries.length > 0) {
        // Sort entries by date descending to find the most recent one
        const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
        document.getElementById("entry-price").value = sorted[0].price;
    } else {
        document.getElementById("entry-price").value = "";
    }

    // Update labels and buttons
    document.getElementById("form-title").textContent = translations[currentLang]["log-purchase"];
    document.getElementById("save-btn").textContent = translations[currentLang]["save"];
    document.getElementById("cancel-form-btn").classList.add("btn-hidden");
}

function loadEntryIntoForm(entry) {
    document.getElementById("entry-id").value = entry.id;
    document.getElementById("entry-date").value = entry.date;
    document.getElementById("entry-qty").value = entry.qty;
    document.getElementById("entry-price").value = entry.price;

    document.getElementById("form-title").textContent = translations[currentLang]["edit-purchase"];
    document.getElementById("save-btn").textContent = translations[currentLang]["update"];
    document.getElementById("cancel-form-btn").classList.remove("btn-hidden");
    
    // Scroll to form on mobile devices
    document.getElementById("log-form-container").scrollIntoView({ behavior: 'smooth' });
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("entry-id").value;
    const date = document.getElementById("entry-date").value;
    const qty = parseFloat(document.getElementById("entry-qty").value);
    const price = parseFloat(document.getElementById("entry-price").value);

    if (isNaN(qty) || qty <= 0 || isNaN(price) || price <= 0) {
        alert("Please enter valid quantities and prices.");
        return;
    }

    if (id) {
        // Edit existing
        const index = entries.findIndex(e => e.id === id);
        if (index !== -1) {
            entries[index] = { id, date, qty, price };
        }
    } else {
        // Add new
        // If there's already an entry for this date, merge/overwrite
        const existingIndex = entries.findIndex(e => e.date === date);
        if (existingIndex !== -1) {
            // Overwrite existing date entry
            entries[existingIndex] = { id: entries[existingIndex].id, date, qty, price };
        } else {
            const newId = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
            entries.push({ id: newId, date, qty, price });
        }
    }

    saveEntries();
    showToast("save-success");
    resetForm();
    
    // Refresh all views
    updateDashboard();
    updateTodayStatus();
    renderCalendar();
    renderHistory();
}

function deleteEntry(id) {
    if (confirm(translations[currentLang]["confirm-delete"])) {
        entries = entries.filter(e => e.id !== id);
        saveEntries();
        showToast("delete-success");
        
        resetForm();
        updateDashboard();
        updateTodayStatus();
        renderCalendar();
        renderHistory();
    }
}

// ==========================================================================
// Calendar Generation & Actions
// ==========================================================================
function renderCalendarWeekdays() {
    const weekdaysGrid = document.getElementById("calendar-weekdays-grid");
    weekdaysGrid.innerHTML = "";
    translations[currentLang].weekdays.forEach(day => {
        const el = document.createElement("div");
        el.textContent = day;
        weekdaysGrid.appendChild(el);
    });
}

function renderCalendar() {
    const daysGrid = document.getElementById("calendar-days-grid");
    daysGrid.innerHTML = "";

    // Set label (e.g. "June 2026")
    const monthLabel = translations[currentLang].months[calendarMonth];
    document.getElementById("calendar-month-year-label").textContent = `${monthLabel} ${calendarYear}`;

    // Get first day of the month (0 = Sun, 1 = Mon, etc.)
    const firstDayIndex = new Date(calendarYear, calendarMonth, 1).getDay();
    
    // Get last day of the current month
    const lastDay = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    
    // Get last day of the previous month
    const prevLastDay = new Date(calendarYear, calendarMonth, 0).getDate();

    // 1. Fill previous month's trailing days
    for (let i = firstDayIndex; i > 0; i--) {
        const prevMonthDay = prevLastDay - i + 1;
        const cell = document.createElement("div");
        cell.className = "calendar-day-cell other-month";
        cell.innerHTML = `<span class="calendar-day-num">${prevMonthDay}</span>`;
        daysGrid.appendChild(cell);
    }

    // 2. Fill current month's days
    const todayStr = getLocalDateString(new Date());

    for (let day = 1; day <= lastDay; day++) {
        const currentMonthString = String(calendarMonth + 1).padStart(2, '0');
        const currentDayString = String(day).padStart(2, '0');
        const cellDateStr = `${calendarYear}-${currentMonthString}-${currentDayString}`;

        const cell = document.createElement("div");
        cell.className = "calendar-day-cell";
        
        // Highlight today
        if (cellDateStr === todayStr) {
            cell.classList.add("today");
        }

        // Highlight selected
        if (cellDateStr === selectedDateStr) {
            cell.classList.add("selected");
        }

        // Find entry for this day
        const dayEntry = entries.find(e => e.date === cellDateStr);
        let badgeHtml = "";
        if (dayEntry) {
            badgeHtml = `<span class="calendar-day-badge">${parseFloat(dayEntry.qty).toFixed(1)} ${translations[currentLang]["liters-abbr"]}</span>`;
        }

        cell.innerHTML = `
            <span class="calendar-day-num">${day}</span>
            ${badgeHtml}
        `;

        // Click handler to select date and populate form
        cell.addEventListener("click", () => {
            selectedDateStr = cellDateStr;
            
            // Remove selection styling from previous elements
            document.querySelectorAll(".calendar-day-cell").forEach(c => c.classList.remove("selected"));
            cell.classList.add("selected");

            // Load entry into form if exists, else reset form for new date
            const entry = entries.find(e => e.date === selectedDateStr);
            if (entry) {
                loadEntryIntoForm(entry);
            } else {
                resetForm();
            }
        });

        daysGrid.appendChild(cell);
    }

    // 3. Fill next month's leading days to make a complete grid row
    const totalCells = firstDayIndex + lastDay;
    const remainingCells = 42 - totalCells; // standard 6-row grid
    const nextDaysToRender = remainingCells >= 7 ? remainingCells - 7 : remainingCells; // 5 or 6 rows

    for (let i = 1; i <= nextDaysToRender; i++) {
        const cell = document.createElement("div");
        cell.className = "calendar-day-cell other-month";
        cell.innerHTML = `<span class="calendar-day-num">${i}</span>`;
        daysGrid.appendChild(cell);
    }
}

// Navigating calendar months
function changeMonth(direction) {
    calendarMonth += direction;
    if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear--;
    } else if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear++;
    }
    renderCalendar();
}

// ==========================================================================
// Purchase History Table rendering
// ==========================================================================
function renderHistory() {
    const historyRows = document.getElementById("history-rows");
    const noHistoryMsg = document.getElementById("no-history-msg");
    historyRows.innerHTML = "";

    // Sort entries by date descending
    const sortedEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date));

    if (sortedEntries.length === 0) {
        noHistoryMsg.classList.remove("hidden");
        return;
    } else {
        noHistoryMsg.classList.add("hidden");
    }

    sortedEntries.forEach(entry => {
        const tr = document.createElement("tr");
        const totalAmt = entry.qty * entry.price;

        tr.innerHTML = `
            <td><strong>${entry.date}</strong></td>
            <td>${parseFloat(entry.qty).toFixed(2)} ${translations[currentLang]["liters-abbr"]}</td>
            <td>₹${parseFloat(entry.price).toFixed(2)}</td>
            <td><strong>${formatCurrency(totalAmt)}</strong></td>
            <td class="actions-cell">
                <button class="icon-btn edit-btn" aria-label="Edit entry">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                </button>
                <button class="icon-btn delete-btn" aria-label="Delete entry">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                </button>
            </td>
        `;

        // Attach action buttons event listeners
        tr.querySelector(".edit-btn").addEventListener("click", () => {
            selectedDateStr = entry.date;
            renderCalendar(); // Redraw selection outline
            loadEntryIntoForm(entry);
        });

        tr.querySelector(".delete-btn").addEventListener("click", () => {
            deleteEntry(entry.id);
        });

        historyRows.appendChild(tr);
    });
}

// ==========================================================================
// Monthly Expense Report Generator
// ==========================================================================
function generateReport(yearMonthString) {
    const reportDoc = document.getElementById("report-doc-content");
    reportDoc.innerHTML = "";

    if (!yearMonthString) {
        return;
    }

    const [year, month] = yearMonthString.split('-').map(Number);
    const monthIndex = month - 1;

    // Filter entries for selected month
    const monthlyEntries = entries
        .filter(e => {
            const d = parseDateString(e.date);
            return d.getFullYear() === year && d.getMonth() === monthIndex;
        })
        .sort((a, b) => a.date.localeCompare(b.date));

    // Stats
    let totalLiters = 0;
    let totalAmount = 0;
    let daysPurchased = monthlyEntries.length;

    monthlyEntries.forEach(e => {
        totalLiters += parseFloat(e.qty);
        totalAmount += e.qty * e.price;
    });

    const avgPrice = daysPurchased > 0 ? totalAmount / totalLiters : 0;
    const daysInMonth = new Date(year, month, 0).getDate();
    const dailyAverage = totalAmount / daysInMonth;

    // Localization strings
    const langDict = translations[currentLang];
    const monthName = langDict.months[monthIndex];

    // Document header
    let html = `
        <h3 class="report-doc-title">${langDict["report-for"]} ${monthName} ${year}</h3>
        <p class="report-doc-subtitle">Generated on: ${getLocalDateString(new Date())}</p>
        
        <div class="report-summary-boxes">
            <div class="report-summary-box">
                <div class="lbl">${langDict["total-liters"]}</div>
                <div class="val">${totalLiters.toFixed(2)} ${langDict["liters-abbr"]}</div>
            </div>
            <div class="report-summary-box">
                <div class="lbl">${langDict["total-amount"]}</div>
                <div class="val">${formatCurrency(totalAmount)}</div>
            </div>
            <div class="report-summary-box">
                <div class="lbl">${langDict["avg-price"]}</div>
                <div class="val">${formatCurrency(avgPrice)}</div>
            </div>
        </div>

        <div class="report-summary-boxes" style="margin-top:-0.5rem;">
            <div class="report-summary-box">
                <div class="lbl">${langDict["days-purchased"]}</div>
                <div class="val">${daysPurchased} / ${daysInMonth}</div>
            </div>
            <div class="report-summary-box" style="grid-column: span 2;">
                <div class="lbl">${langDict["daily-average"]}</div>
                <div class="val">${formatCurrency(dailyAverage)}</div>
            </div>
        </div>
    `;

    // Ledger table (include all days of the month or just purchased days?
    // Including all days of the month makes it look like a real milk ledger card!)
    html += `
        <table class="report-table">
            <thead>
                <tr>
                    <th>${langDict["th-date"]}</th>
                    <th>${langDict["th-qty"]}</th>
                    <th>${langDict["th-price"]}</th>
                    <th>${langDict["th-total"]}</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let day = 1; day <= daysInMonth; day++) {
        const currentDayStr = String(day).padStart(2, '0');
        const formattedMonthStr = String(month).padStart(2, '0');
        const dateStr = `${year}-${formattedMonthStr}-${currentDayStr}`;

        const entry = monthlyEntries.find(e => e.date === dateStr);
        if (entry) {
            html += `
                <tr>
                    <td><strong>${dateStr}</strong></td>
                    <td>${parseFloat(entry.qty).toFixed(2)} ${langDict["liters-abbr"]}</td>
                    <td>₹${parseFloat(entry.price).toFixed(2)}</td>
                    <td><strong>${formatCurrency(entry.qty * entry.price)}</strong></td>
                </tr>
            `;
        } else {
            // Log empty day
            html += `
                <tr style="opacity: 0.5;">
                    <td>${dateStr}</td>
                    <td>0.00 ${langDict["liters-abbr"]}</td>
                    <td>-</td>
                    <td>₹0.00</td>
                </tr>
            `;
        }
    }

    html += `
            </tbody>
        </table>
    `;

    reportDoc.innerHTML = html;
}

// Export report data to CSV
function downloadCSV(yearMonthString) {
    if (!yearMonthString) return;

    const [year, month] = yearMonthString.split('-').map(Number);
    const monthIndex = month - 1;

    const monthlyEntries = entries
        .filter(e => {
            const d = parseDateString(e.date);
            return d.getFullYear() === year && d.getMonth() === monthIndex;
        })
        .sort((a, b) => a.date.localeCompare(b.date));

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Quantity (L),Price per Liter (INR),Total Cost (INR)\r\n";

    monthlyEntries.forEach(e => {
        const totalCost = (e.qty * e.price).toFixed(2);
        csvContent += `${e.date},${e.qty},${e.price},${totalCost}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `milk_expense_report_${yearMonthString}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==========================================================================
// Setup event listeners & bootstrap application
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Language Toggle
    const langBtn = document.getElementById("lang-btn");
    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "ta" : "en";
        localStorage.setItem("milk_tracker_lang", currentLang);
        updateLanguageUI();
    });

    // 2. Theme Toggle
    const themeBtn = document.getElementById("theme-btn");
    themeBtn.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("milk_tracker_theme", currentTheme);
        updateThemeUI();
    });

    // 3. Calendar Nav
    document.getElementById("prev-month-btn").addEventListener("click", () => changeMonth(-1));
    document.getElementById("next-month-btn").addEventListener("click", () => changeMonth(1));

    // 4. Quick Log Button
    document.getElementById("quick-log-btn").addEventListener("click", () => {
        // Select today's date
        selectedDateStr = getLocalDateString(new Date());
        renderCalendar();
        
        const todayEntry = entries.find(e => e.date === selectedDateStr);
        if (todayEntry) {
            loadEntryIntoForm(todayEntry);
        } else {
            resetForm();
            document.getElementById("log-form-container").scrollIntoView({ behavior: 'smooth' });
        }
    });

    // 5. Form Actions
    const purchaseForm = document.getElementById("purchase-form");
    purchaseForm.addEventListener("submit", handleFormSubmit);

    const cancelFormBtn = document.getElementById("cancel-form-btn");
    cancelFormBtn.addEventListener("click", () => {
        resetForm();
    });

    // 6. Report Modal Actions
    const reportModal = document.getElementById("report-modal");
    const openReportBtn = document.getElementById("report-modal-btn");
    const closeReportBtn = document.getElementById("close-report-btn");
    const monthSelect = document.getElementById("report-month-select");

    // Default report select to current month
    const today = new Date();
    const currentYearMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    monthSelect.value = currentYearMonth;

    openReportBtn.addEventListener("click", () => {
        generateReport(monthSelect.value);
        reportModal.classList.remove("hidden");
    });

    closeReportBtn.addEventListener("click", () => {
        reportModal.classList.add("hidden");
    });

    // Close modal by clicking overlay
    reportModal.addEventListener("click", (e) => {
        if (e.target === reportModal) {
            reportModal.classList.add("hidden");
        }
    });

    monthSelect.addEventListener("change", () => {
        generateReport(monthSelect.value);
    });

    document.getElementById("export-csv-btn").addEventListener("click", () => {
        downloadCSV(monthSelect.value);
    });

    document.getElementById("print-report-btn").addEventListener("click", () => {
        window.print();
    });

    // Initialize UI and date form fields
    const dateInput = document.getElementById("entry-date");
    dateInput.value = selectedDateStr;
    dateInput.addEventListener("change", (e) => {
        selectedDateStr = e.target.value;
        // Parse date for calendar highlighting sync if user types/changes it
        const parsed = parseDateString(selectedDateStr);
        calendarYear = parsed.getFullYear();
        calendarMonth = parsed.getMonth();
        
        renderCalendar();
        const entry = entries.find(e => e.date === selectedDateStr);
        if (entry) {
            loadEntryIntoForm(entry);
        } else {
            // Keep user input date but reset form other fields
            const tempDate = selectedDateStr;
            resetForm();
            selectedDateStr = tempDate;
            document.getElementById("entry-date").value = selectedDateStr;
        }
    });

    // Bootstrap app
    updateThemeUI();
    updateLanguageUI();
    resetForm();
});
