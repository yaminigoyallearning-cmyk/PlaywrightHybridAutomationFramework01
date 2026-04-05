const fs = require('fs');
const path = require('path');

// Read test results
const resultsPath = 'test-results/results.json';
const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));

// Calculate statistics
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
let totalDuration = 0;
const testDetails = [];

results.suites.forEach(suite => {
  suite.tests.forEach(test => {
    totalTests++;
    totalDuration += test.duration || 0;
    
    const status = test.status === 'passed' ? 'passed' : 'failed';
    if (status === 'passed') {
      passedTests++;
    } else {
      failedTests++;
    }
    
    testDetails.push({
      name: test.title,
      suite: suite.title,
      status: status,
      duration: (test.duration / 1000).toFixed(2),
      error: test.error?.message || '',
      file: test.location?.file || ''
    });
  });
});

const passRate = totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(1) : 0;
const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });

// Generate HTML report
const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Execution Report - Orange HRM Framework</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            min-height: 100vh;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            overflow: hidden;
        }
        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px;
            text-align: center;
        }
        h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }
        .subheader {
            font-size: 1.1em;
            opacity: 0.9;
        }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            padding: 40px;
            background: #f8f9fa;
        }
        .stat-card {
            background: white;
            padding: 25px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            text-align: center;
            border-left: 4px solid;
        }
        .stat-card.passed {
            border-left-color: #28a745;
        }
        .stat-card.failed {
            border-left-color: #dc3545;
        }
        .stat-card.total {
            border-left-color: #007bff;
        }
        .stat-card.duration {
            border-left-color: #fd7e14;
        }
        .stat-number {
            font-size: 2em;
            font-weight: bold;
            color: #333;
            margin: 10px 0;
        }
        .stat-label {
            font-size: 0.9em;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .content {
            padding: 40px;
        }
        h2 {
            color: #333;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #667eea;
        }
        .test-list {
            margin-top: 20px;
        }
        .test-item {
            background: #f8f9fa;
            padding: 15px;
            margin-bottom: 10px;
            border-radius: 5px;
            border-left: 4px solid;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .test-item.passed {
            border-left-color: #28a745;
            background: #f0fff4;
        }
        .test-item.failed {
            border-left-color: #dc3545;
            background: #fff5f5;
        }
        .test-name {
            flex: 1;
        }
        .test-name strong {
            color: #333;
            display: block;
        }
        .test-suite {
            font-size: 0.85em;
            color: #666;
            margin-top: 5px;
        }
        .test-status {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-left: 20px;
        }
        .badge {
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.85em;
            font-weight: bold;
        }
        .badge.passed {
            background: #28a745;
            color: white;
        }
        .badge.failed {
            background: #dc3545;
            color: white;
        }
        .duration {
            font-weight: bold;
            color: #666;
            min-width: 80px;
            text-align: right;
        }
        footer {
            background: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #666;
            font-size: 0.9em;
            border-top: 1px solid #dee2e6;
        }
        .meta {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 5px;
        }
        .meta-item {
            font-size: 0.9em;
        }
        .meta-label {
            color: #666;
            font-weight: bold;
            margin-bottom: 5px;
        }
        .meta-value {
            color: #333;
        }
        .pass-rate {
            font-size: 1.2em;
            font-weight: bold;
            color: ${passRate >= 80 ? '#28a745' : passRate >= 50 ? '#fd7e14' : '#dc3545'};
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>🚀 Test Execution Report</h1>
            <p class="subheader">Orange HRM - Playwright Hybrid Automation Framework</p>
        </header>
        
        <div class="summary">
            <div class="stat-card total">
                <div class="stat-label">Total Tests</div>
                <div class="stat-number">${totalTests}</div>
            </div>
            <div class="stat-card passed">
                <div class="stat-label">Passed ✓</div>
                <div class="stat-number">${passedTests}</div>
            </div>
            <div class="stat-card ${failedTests > 0 ? 'failed' : 'passed'}">
                <div class="stat-label">Failed ✗</div>
                <div class="stat-number">${failedTests}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Pass Rate</div>
                <div class="stat-number pass-rate">${passRate}%</div>
            </div>
            <div class="stat-card duration">
                <div class="stat-label">Total Duration</div>
                <div class="stat-number">${(totalDuration / 1000).toFixed(1)}s</div>
            </div>
        </div>

        <div class="content">
            <div class="meta">
                <div class="meta-item">
                    <div class="meta-label">📅 Date & Time</div>
                    <div class="meta-value">${timestamp}</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">🌐 Environment</div>
                    <div class="meta-value">QA - Orange HRM Demo</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">🔧 Browser</div>
                    <div class="meta-value">Chromium</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">⏱️ Average Duration</div>
                    <div class="meta-value">${(totalDuration / totalTests / 1000).toFixed(2)}s per test</div>
                </div>
            </div>

            <h2>📋 Test Results</h2>
            <div class="test-list">
                ${testDetails.map((test, idx) => `
                <div class="test-item ${test.status}">
                    <div class="test-name">
                        <strong>${idx + 1}. ${test.name}</strong>
                        <div class="test-suite">📁 ${test.suite}</div>
                        ${test.error ? `<div style="color: #dc3545; margin-top: 8px; font-size: 0.85em;">❌ ${test.error}</div>` : ''}
                    </div>
                    <div class="test-status">
                        <span class="duration">${test.duration}s</span>
                        <span class="badge ${test.status}">${test.status.toUpperCase()}</span>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>

        <footer>
            <p>Generated on ${timestamp}</p>
            <p><strong>Framework:</strong> Playwright 1.40.0 | <strong>Language:</strong> TypeScript 5.3.3</p>
            <p>Orange HRM - Hybrid Automation Framework © 2026</p>
        </footer>
    </div>
</body>
</html>
`;

// Write report
fs.writeFileSync('playwright-report/test-report.html', html);
console.log('✓ HTML Report generated: playwright-report/test-report.html');
console.log(`\n📊 Summary:`);
console.log(`   Total Tests: ${totalTests}`);
console.log(`   ✓ Passed: ${passedTests}`);
console.log(`   ✗ Failed: ${failedTests}`);
console.log(`   Pass Rate: ${passRate}%`);
console.log(`   Duration: ${(totalDuration / 1000).toFixed(2)}s\n`);
