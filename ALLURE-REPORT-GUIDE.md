# 📊 Allure Report - Sharing Guide

## Available Reports

### 1. **allure-report-shareable.html** ⭐ RECOMMENDED
- **Size**: 257 KB
- **Purpose**: Easy sharing and distribution
- **Features**:
  - ✅ Fully self-contained (no dependencies)
  - ✅ No server required - open directly in browser
  - ✅ Responsive design (works on mobile/tablet)
  - ✅ Export data as CSV or JSON
  - ✅ Print-friendly (Ctrl+P)
  - ✅ Professional styling
  - ✅ All test data embedded

**Best for**: Email, cloud storage, messaging apps, reports

### 2. **allure-report.html**
- **Size**: 18.5 KB
- **Purpose**: Quick reference report
- **Features**:
  - ✅ Lightweight
  - ✅ All tests visible at a glance
  - ✅ Professional formatting

**Best for**: Quick review

### 3. **playwright-report/** (Folder)
- **Purpose**: Interactive Playwright dashboard
- **Usage**: `npx playwright show-report`
- **Features**:
  - Videos of test execution
  - Screenshots
  - Detailed stack traces
  - Full test logs

**Best for**: Local debugging and analysis

---

## How to Share

### 📧 Via Email
1. Attach `allure-report-shareable.html`
2. Recipients just double-click to view
3. Works offline - no internet needed

### ☁️ Via Cloud Storage
1. Upload to Google Drive / OneDrive / Dropbox
2. Generate shareable link
3. Anyone can view with one click

### 🌐 Via Web Server
```bash
# Simple HTTP server
python -m http.server 8000

# Node.js
npx http-server

# Then share: http://your-ip:8000/allure-report-shareable.html
```

### 📱 Via Chat/Messaging
- Send the .html file directly
- Recipients download and open
- Mobile-friendly view available

---

## Features Overview

### Statistics Dashboard
- Total tests executed
- Pass/fail/skipped counts
- Pass rate percentage
- Execution duration

### Test Breakdown by Suite
| Suite | Tests | Passed | Duration |
|-------|-------|--------|----------|
| Login Tests | 7 | 7 | 39.76s |
| Add User Tests | 9 | 9 | 84.11s |

### Individual Test Details
- Test name and description
- Execution status (Pass/Fail/Skip)
- Duration in seconds
- Severity level
- Number of steps
- Attachments (logs, screenshots)

### Export Options
- **CSV**: Spreadsheet format for analysis
- **JSON**: Programmatic access to data
- **PDF**: Print the report

---

## Test Results Summary

✅ **16/16 Tests Passed** (100% Pass Rate)

### Login Tests (7)
1. ✅ successfully load login page - 4.52s
2. ✅ display username and password input fields - 5.37s
3. ✅ successfully login with valid credentials - 7.91s
4. ✅ display error for invalid password - 6.54s
5. ✅ allow user to navigate to forgot password - 4.90s
6. ✅ verify Orange HRM version and branding - 3.77s
7. ✅ logout from dashboard - 6.77s

### Add User Tests (9)
1. ✅ navigate to Add User page via Admin menu - 8.19s
2. ✅ display all required form fields - 9.04s
3. ✅ create a new user with valid credentials - 9.23s
4. ✅ prevent duplicate username creation - 8.36s
5. ✅ validate password field requirements - 7.47s
6. ✅ cancel user creation without saving - 9.80s
7. ✅ verify created user appears in user list - 11.05s
8. ✅ validate all required fields are mandatory - 11.02s
9. ✅ display user role options in dropdown - 9.94s

---

## Performance Metrics

| Metric | Value |
|--------|-------|
| **Total Duration** | 123.87s (2 min 4 sec) |
| **Average per Test** | 7.74s |
| **Fastest Test** | 3.77s |
| **Slowest Test** | 11.05s |
| **Pass Rate** | 100% |
| **Test Data** | 16 Results, 177 Artifacts |

---

## System Information

- **Framework**: Playwright 1.40.0
- **Language**: TypeScript 5.3.3
- **Browser**: Chromium
- **Environment**: QA (Orange HRM Demo)
- **Execution**: Sequential (1 Worker)
- **Reporter**: allure-playwright

---

## Troubleshooting

### Report won't open
- Try a different browser (Chrome, Firefox, Safari)
- Check file isn't corrupted
- Ensure JavaScript is enabled

### Export buttons not working
- Check browser console (F12)
- Try a modern browser (Chrome/Firefox/Edge)
- Ensure file is saved with .html extension

### Print looks different
- Try print preview before printing
- Adjust margins in print settings
- Use Chrome for best results

---

## File Locations

```
PlaywrightHybridAutomationFramework/
├── allure-report-shareable.html      ⭐ Main shareable report
├── allure-report.html                (Lightweight version)
├── allure-results/                   (Raw Allure data - 177 files)
├── playwright-report/                (Playwright interactive report)
├── test-results/                     (Screenshots & videos)
└── test-results/results.json         (Machine-readable results)
```

---

## Generated: April 4, 2026
Report: Orange HRM - Playwright Hybrid Automation Framework
Status: ✅ All 16 Tests Passing (100% Pass Rate)
