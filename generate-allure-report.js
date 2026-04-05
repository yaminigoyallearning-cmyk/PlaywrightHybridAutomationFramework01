const fs = require('fs');
const path = require('path');

// Parse Allure results from JSON files
const resultsDir = './allure-results';
const allureResults = [];
const allureAttachments = {};
const allureContainers = {};

// Read all result files
fs.readdirSync(resultsDir)
  .filter(f => f.endsWith('-result.json'))
  .forEach(file => {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8'));
      allureResults.push(content);
    } catch (e) {
      console.log(`⚠ Failed to parse ${file}`);
    }
  });

// Read container files
fs.readdirSync(resultsDir)
  .filter(f => f.endsWith('-container.json'))
  .forEach(file => {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8'));
      allureContainers[content.uuid] = content;
    } catch (e) {
      // Skip on error
    }
  });

// Organize results by suite
const suites = {};
allureResults.forEach(result => {
  const labelMap = {};
  if (result.labels) {
    result.labels.forEach(label => {
      labelMap[label.name] = label.value;
    });
  }
  
  const suite = labelMap.suite || 'General';
  if (!suites[suite]) {
    suites[suite] = [];
  }
  
  suites[suite].push({
    name: result.name,
    status: result.status,
    duration: result.stop - result.start,
    description: result.description || '',
    steps: result.steps || [],
    parameters: result.parameters || [],
    attachments: result.attachments || [],
    labels: result.labels || []
  });
});

// Calculate statistics
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
let skippedTests = 0;
let totalDuration = 0;

Object.values(suites).forEach(suiteTests => {
  suiteTests.forEach(test => {
    totalTests++;
    totalDuration += test.duration;
    if (test.status === 'passed') passedTests++;
    else if (test.status === 'failed') failedTests++;
    else if (test.status === 'skipped') skippedTests++;
  });
});

const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
const passRate = totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(1) : 0;

// Generate HTML Report
const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Allure Report - Orange HRM Framework</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { height: 100%; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) no-repeat fixed;
            color: #333;
            padding: 20px;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
        }
        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 50px 40px;
            text-align: center;
        }
        header h1 {
            font-size: 3em;
            margin-bottom: 10px;
            letter-spacing: 1px;
        }
        header p {
            font-size: 1.1em;
            opacity: 0.95;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 15px;
            padding: 40px;
            background: #f5f7fa;
        }
        .stat-box {
            background: white;
            padding: 25px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            text-align: center;
            border-top: 4px solid;
            transition: transform 0.2s;
        }
        .stat-box:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .stat-box.passed { border-top-color: #5cb85c; }
        .stat-box.failed { border-top-color: #d9534f; }
        .stat-box.skipped { border-top-color: #f0ad4e; }
        .stat-box.total { border-top-color: #0275d8; }
        .stat-box.duration { border-top-color: #5bc0de; }
        .stat-number {
            font-size: 2.5em;
            font-weight: bold;
            color: #333;
            margin: 10px 0;
        }
        .stat-label {
            font-size: 0.85em;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .content {
            padding: 40px;
        }
        .content h2 {
            color: #333;
            margin-bottom: 25px;
            padding-bottom: 15px;
            border-bottom: 3px solid #667eea;
            font-size: 1.5em;
        }
        .suite-section {
            margin-bottom: 40px;
        }
        .suite-header {
            background: #f8f9fa;
            padding: 15px 20px;
            border-left: 4px solid #667eea;
            margin-bottom: 15px;
            border-radius: 4px;
            font-weight: bold;
            font-size: 1.1em;
            color: #333;
        }
        .test-row {
            display: flex;
            align-items: center;
            padding: 15px 20px;
            background: #f8f9fa;
            margin-bottom: 8px;
            border-radius: 5px;
            border-left: 4px solid;
            transition: background 0.2s;
        }
        .test-row:hover {
            background: #f0f2f5;
        }
        .test-row.passed {
            border-left-color: #5cb85c;
            background: #f0fdf4;
        }
        .test-row.failed {
            border-left-color: #d9534f;
            background: #fef5f5;
        }
        .test-row.skipped {
            border-left-color: #f0ad4e;
            background: #fffbf0;
        }
        .test-name {
            flex: 1;
            padding: 0 15px;
        }
        .test-name strong {
            display: block;
            color: #333;
            margin-bottom: 5px;
        }
        .test-description {
            font-size: 0.85em;
            color: #666;
            margin-top: 5px;
        }
        .test-status {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .status-badge {
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 0.85em;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .status-badge.passed {
            background: #5cb85c;
            color: white;
        }
        .status-badge.failed {
            background: #d9534f;
            color: white;
        }
        .status-badge.skipped {
            background: #f0ad4e;
            color: white;
        }
        .duration {
            color: #666;
            font-weight: bold;
            min-width: 100px;
            text-align: right;
        }
        .meta-info {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            padding: 30px;
            background: #f8f9fa;
            border-radius: 8px;
            margin-bottom: 30px;
        }
        .meta-item {
            font-size: 0.9em;
        }
        .meta-label {
            color: #666;
            font-weight: bold;
            margin-bottom: 8px;
        }
        .meta-value {
            color: #333;
            font-size: 1.05em;
        }
        footer {
            background: #2c3e50;
            color: white;
            padding: 30px;
            text-align: center;
            font-size: 0.9em;
        }
        footer p {
            margin-bottom: 8px;
        }
        .pass-rate {
            font-size: 1.3em;
            font-weight: bold;
            color: ${passRate >= 80 ? '#5cb85c' : passRate >= 50 ? '#f0ad4e' : '#d9534f'};
        }
        .steps {
            margin-top: 10px;
            padding: 10px;
            background: #fff;
            border-radius: 4px;
            border-left: 2px solid #ddd;
        }
        .step {
            margin-bottom: 8px;
            padding: 8px;
            background: #f9f9f9;
            border-radius: 3px;
            font-size: 0.9em;
        }
        .step-pass { border-left: 3px solid #5cb85c; }
        .step-fail { border-left: 3px solid #d9534f; }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>📊 Allure Report</h1>
            <p>Orange HRM - Playwright Hybrid Automation Framework</p>
        </header>

        <div class="stats-grid">
            <div class="stat-box total">
                <div class="stat-label">Total Tests</div>
                <div class="stat-number">${totalTests}</div>
            </div>
            <div class="stat-box passed">
                <div class="stat-label">✓ Passed</div>
                <div class="stat-number">${passedTests}</div>
            </div>
            <div class="stat-box ${failedTests > 0 ? 'failed' : 'passed'}">
                <div class="stat-label">✗ Failed</div>
                <div class="stat-number">${failedTests}</div>
            </div>
            <div class="stat-box skipped">
                <div class="stat-label">⊘ Skipped</div>
                <div class="stat-number">${skippedTests}</div>
            </div>
            <div class="stat-box">
                <div class="stat-label">Pass Rate</div>
                <div class="stat-number pass-rate">${passRate}%</div>
            </div>
            <div class="stat-box duration">
                <div class="stat-label">Duration</div>
                <div class="stat-number">${(totalDuration / 1000).toFixed(1)}s</div>
            </div>
        </div>

        <div class="content">
            <div class="meta-info">
                <div class="meta-item">
                    <div class="meta-label">📅 Report Date</div>
                    <div class="meta-value">${timestamp}</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">🌐 Test Environment</div>
                    <div class="meta-value">QA - Orange HRM Demo</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">🔧 Framework</div>
                    <div class="meta-value">Playwright 1.40.0 + TypeScript</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">🌍 Browser</div>
                    <div class="meta-value">Chromium</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">⏱️ Avg Test Duration</div>
                    <div class="meta-value">${(totalDuration / totalTests / 1000).toFixed(2)}s</div>
                </div>
                <div class="meta-item">
                    <div class="meta-label">👷 Execution Mode</div>
                    <div class="meta-value">Sequential (1 Worker)</div>
                </div>
            </div>

            <h2>Test Results by Suite</h2>
            ${Object.entries(suites).map(([suiteName, tests]) => `
                <div class="suite-section">
                    <div class="suite-header">📦 ${suiteName}</div>
                    ${tests.map((test, idx) => `
                        <div class="test-row ${test.status}">
                            <div class="test-name">
                                <strong>${idx + 1}. ${test.name}</strong>
                                ${test.description ? `<div class="test-description">${test.description}</div>` : ''}
                            </div>
                            <div class="test-status">
                                <span class="duration">${(test.duration / 1000).toFixed(2)}s</span>
                                <span class="status-badge ${test.status}">${test.status}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>

        <footer>
            <p><strong>Allure Report Generated</strong> | ${timestamp}</p>
            <p>Framework: Playwright 1.40.0 | Language: TypeScript 5.3.3 | Reporter: allure-playwright</p>
            <p>Orange HRM Hybrid Automation Framework © 2026</p>
        </footer>
    </div>
</body>
</html>
`;

// Write the report
fs.writeFileSync('allure-report.html', html);
console.log('✅ Allure Report generated: allure-report.html');
console.log(`\n📊 Test Summary:`);
console.log(`   Total: ${totalTests}`);
console.log(`   ✓ Passed: ${passedTests} (${passRate}%)`);
console.log(`   ✗ Failed: ${failedTests}`);
console.log(`   ⊘ Skipped: ${skippedTests}`);
console.log(`   Duration: ${(totalDuration / 1000).toFixed(2)}s\n`);
