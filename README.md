# Milk Expense Tracker (பால் செலவு கண்காணிப்பாளர்)

A high-fidelity, mobile-friendly personal Milk Expense Tracker built with modern HTML5, CSS, and Vanilla JavaScript. Features full English and Tamil localization, a dynamic calendar overview, visual dashboard metrics, and a monthly report generator.

## Key Features

- **Quick Log Entry**: Easily log the milk quantity (in liters) and the price per liter for any selected date.
- **Auto Price Population**: Remembers and automatically pre-fills your most recent purchase price to speed up logging.
- **Interactive Calendar**:
  - Highlights dates containing logged purchases with their quantities.
  - Clicking any date instantly selects it and loads its purchase data for viewing, editing, or deleting.
  - Displays calendar headers and week layouts dynamically in the chosen language.
- **Bilingual Interface**: Seamless translation toggle between English and Tamil (தமிழ்).
- **Responsive Dashboard**:
  - Total Liters purchased in the current month.
  - Total Spent in the current month.
  - Average Daily Expense (accurate to elapsed days in the current month).
  - Rolling Weekly Expense (last 7 days), Monthly, and Yearly spending.
- **Report Generation**:
  - Generate full ledger sheets for any selected month.
  - Print-friendly layout matching paper invoices.
  - Export ledger data directly to a CSV file.
- **Modern Responsive Design**: Smooth gradients, frosted glass cards (glassmorphism), dark mode by default, and responsive sizing that feels like a native mobile app.
- **Data Privacy**: Runs 100% locally in your web browser. All records are saved in the browser's `localStorage` (no internet connection or backend required).

## Directory Structure

```
milk-tracker/
├── index.html   # HTML5 structure and UI templates
├── styles.css   # Modern glassmorphism themes & responsive CSS rules
├── app.js       # App state, calculations, calendar logic, CRUD, and translations
└── README.md    # Documentation (This file)
```

## Getting Started

1. Open a terminal or file explorer.
2. Locate the project folder at:
   `C:\Users\USER\.gemini\antigravity\scratch\milk-tracker`
3. Double-click the `index.html` file or open it in any modern web browser (Chrome, Firefox, Edge, Safari, etc.).
4. Start tracking your milk expenses!
