const fs = require('fs');
const path = require('path');

// Read all result files
const resultsDir = './allure-results';
const allTests = [];

fs.readdirSync(resultsDir)
  .filter(f => f.endsWith('-result.json'))
  .forEach(file => {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8'));
      
      // Extract labels
      const labels = {};
      if (content.labels) {
        content.labels.forEach(label => {
          labels[label.name] = label.value;
        });
      }
      
      allTests.push({
        name: content.name,
        status: content.status,
        duration: content.stop - content.start,
        suite: labels.suite || 'General',
        severity: labels.severity || 'normal',
        description: content.description || '',
        steps: content.steps || [],
        attachments: content.attachments || [],
        parameters: content.parameters || [],
        historyId: content.historyId || '',
        uuid: content.uuid || ''
      });
    } catch (e) {
      console.error(`Failed to parse ${file}`);
    }
  });

// Group by suite
const bySuite = {};
allTests.forEach(test => {
  if (!bySuite[test.suite]) {
    bySuite[test.suite] = [];
  }
  bySuite[test.suite].push(test);
});

// Calculate stats
const stats = {
  total: allTests.length,
  passed: allTests.filter(t => t.status === 'passed').length,
  failed: allTests.filter(t => t.status === 'failed').length,
  skipped: allTests.filter(t => t.status === 'skipped').length,
  totalDuration: allTests.reduce((sum, t) => sum + t.duration, 0),
  avgDuration: 0,
  minDuration: Math.min(...allTests.map(t => t.duration)),
  maxDuration: Math.max(...allTests.map(t => t.duration))
};

stats.avgDuration = stats.total > 0 ? stats.totalDuration / stats.total : 0;
stats.passRate = stats.total > 0 ? ((stats.passed / stats.total) * 100).toFixed(1) : 0;

// Print detailed report
console.log('\n' + '='.repeat(80));
console.log('📊 ALLURE TEST REPORT - DETAILED ANALYSIS');
console.log('='.repeat(80) + '\n');

console.log('📈 EXECUTIVE SUMMARY');
console.log('-'.repeat(80));
console.log(`Total Tests Executed:     ${stats.total}`);
console.log(`✓ Passed:                 ${stats.passed} (${stats.passRate}%)`);
console.log(`✗ Failed:                 ${stats.failed}`);
console.log(`⊘ Skipped:                ${stats.skipped}`);
console.log(`Pass Rate:                ${stats.passRate}%`);
console.log(`Total Duration:           ${(stats.totalDuration / 1000).toFixed(2)}s`);
console.log(`Average Duration/Test:    ${(stats.avgDuration / 1000).toFixed(2)}s`);
console.log(`Fastest Test:             ${(stats.minDuration / 1000).toFixed(2)}s`);
console.log(`Slowest Test:             ${(stats.maxDuration / 1000).toFixed(2)}s`);
console.log();

// By Suite
console.log('🏗️  TEST SUITES');
console.log('-'.repeat(80));
Object.entries(bySuite).forEach(([suite, tests]) => {
  const suiteStats = {
    total: tests.length,
    passed: tests.filter(t => t.status === 'passed').length,
    failed: tests.filter(t => t.status === 'failed').length
  };
  const suiteDuration = tests.reduce((sum, t) => sum + t.duration, 0);
  
  console.log(`\n  ${suite}`);
  console.log(`    Tests:        ${suiteStats.total}`);
  console.log(`    ✓ Passed:     ${suiteStats.passed}`);
  console.log(`    ✗ Failed:     ${suiteStats.failed}`);
  console.log(`    Duration:     ${(suiteDuration / 1000).toFixed(2)}s`);
  console.log(`    Avg/Test:     ${((suiteDuration / suiteStats.total) / 1000).toFixed(2)}s`);
});
console.log();

// Detailed test list
console.log('📋 DETAILED TEST RESULTS');
console.log('-'.repeat(80));
Object.entries(bySuite).forEach(([suite, tests]) => {
  console.log(`\n🔹 ${suite}`);
  console.log('  ' + '─'.repeat(76));
  
  tests.forEach((test, idx) => {
    const statusIcon = test.status === 'passed' ? '✓' : test.status === 'failed' ? '✗' : '⊘';
    const statusColor = test.status === 'passed' ? '\x1b[32m' : test.status === 'failed' ? '\x1b[31m' : '\x1b[33m';
    const resetColor = '\x1b[0m';
    
    console.log(`  ${idx + 1}. ${statusColor}${statusIcon}${resetColor} ${test.name}`);
    console.log(`     Duration: ${(test.duration / 1000).toFixed(2)}s`);
    console.log(`     Severity: ${test.severity}`);
    
    if (test.steps && test.steps.length > 0) {
      console.log(`     Steps: ${test.steps.length}`);
      test.steps.forEach((step, stepIdx) => {
        const stepStatus = step.status || 'unknown';
        const stepIcon = stepStatus === 'passed' ? '✓' : stepStatus === 'failed' ? '✗' : '→';
        console.log(`       ${stepIdx + 1}. ${stepIcon} ${step.name}`);
      });
    }
    
    if (test.attachments && test.attachments.length > 0) {
      console.log(`     Attachments: ${test.attachments.length}`);
      test.attachments.forEach(att => {
        console.log(`       - ${att.name} (${att.type})`);
      });
    }
  });
});

console.log('\n' + '='.repeat(80));
console.log('✅ Report generated on: ' + new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
console.log('='.repeat(80) + '\n');
