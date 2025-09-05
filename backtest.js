// Application data
const appData = {
  "backtestResults": {
    "winRate": 67.3,
    "avgPL": 1247.50,
    "maxDrawdown": 8.2,
    "riskRewardRatio": 1.85,
    "sharpeRatio": 1.34,
    "totalTrades": 156,
    "totalReturn": 23.7,
    "monthlyReturns": [
      {"month": "Jan 2024", "return": 2.3},
      {"month": "Feb 2024", "return": -1.1},
      {"month": "Mar 2024", "return": 4.2},
      {"month": "Apr 2024", "return": 1.8},
      {"month": "May 2024", "return": 3.1},
      {"month": "Jun 2024", "return": -0.7}
    ],
    "equityCurve": [
      {"date": "2024-01-01", "value": 100000},
      {"date": "2024-01-15", "value": 102300},
      {"date": "2024-02-01", "value": 101200},
      {"date": "2024-02-15", "value": 105400},
      {"date": "2024-03-01", "value": 107200},
      {"date": "2024-03-15", "value": 111300}
    ]
  },
  "scenarios": {
    "historicalCrises": [
      {"name": "COVID-19 Crash (March 2020)", "impact": "-37.2%", "duration": "23 days"},
      {"name": "Lehman Collapse (2008)", "impact": "-54.1%", "duration": "157 days"},
      {"name": "Dotcom Bubble (2000-2002)", "impact": "-49.8%", "duration": "929 days"},
      {"name": "Black Monday (1987)", "impact": "-22.6%", "duration": "1 day"},
      {"name": "Asian Financial Crisis (1997)", "impact": "-31.3%", "duration": "89 days"}
    ],
    "technicalPatterns": [
      {"name": "Inverted Hammer", "bullish": true, "successRate": "63%"},
      {"name": "Shooting Star", "bullish": false, "successRate": "71%"},
      {"name": "Head & Shoulders", "bullish": false, "successRate": "68%"},
      {"name": "Double Top", "bullish": false, "successRate": "65%"},
      {"name": "Cup & Handle", "bullish": true, "successRate": "72%"}
    ]
  },
  "analysts": [
    {"name": "Zerodha Research", "accuracy": "73%", "bias": "Neutral"},
    {"name": "Angel One", "accuracy": "69%", "bias": "Bullish"},
    {"name": "HDFC Securities", "accuracy": "71%", "bias": "Conservative"},
    {"name": "ICICI Direct", "accuracy": "68%", "bias": "Aggressive"}
  ],
  "monteCarloResults": {
    "expectedReturn": 15.3,
    "worstCase": -12.7,
    "bestCase": 47.8,
    "confidenceInterval95": ["-8.2%", "38.9%"],
    "probabilityOfProfit": 72.4
  }
};

// Global chart instances
let equityChart = null;
let resilienceChart = null;
let monteCarloChart = null;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeTabs();
  initializeHistoricalTab();
  initializeScenarioTab();
  initializePredictiveTab();
  
  // Initialize charts after a short delay to ensure DOM is ready
  setTimeout(() => {
    initializeCharts();
  }, 100);
});

// Tab Management - Fixed
function initializeTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const targetTab = button.getAttribute('data-tab');
      
      // Remove active class from all tabs and panels
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanels.forEach(panel => panel.classList.remove('active'));
      
      // Add active class to clicked tab and corresponding panel
      button.classList.add('active');
      const targetPanel = document.getElementById(`${targetTab}-tab`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
      
      // Initialize charts for the active tab
      setTimeout(() => {
        if (targetTab === 'scenario' && !resilienceChart) {
          initializeResilienceChart();
        } else if (targetTab === 'predictive' && !monteCarloChart) {
          initializeMonteCarloChart();
        }
      }, 100);
    });
  });
}

// Historical Backtesting Tab
function initializeHistoricalTab() {
  const form = document.getElementById('backtest-form');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    e.stopPropagation();
    runBacktest();
  });

  // Export buttons with improved feedback
  document.getElementById('export-chart').addEventListener('click', (e) => {
    e.preventDefault();
    exportChart();
  });
  
  document.getElementById('export-monthly').addEventListener('click', (e) => {
    e.preventDefault();
    exportMonthlyReturns();
  });

  // Initialize monthly returns table
  displayMonthlyReturns();
}

function runBacktest() {
  const button = document.querySelector('#backtest-form button[type="submit"]');
  const spinner = button.querySelector('.loading-spinner');
  const btnText = button.querySelector('.btn-text');
  
  // Show loading state
  button.classList.add('loading');
  if (spinner) spinner.classList.remove('hidden');
  if (btnText) btnText.style.display = 'none';
  
  // Simulate backtest process
  setTimeout(() => {
    updateBacktestResults();
    updateEquityChart();
    
    // Hide loading state
    button.classList.remove('loading');
    if (spinner) spinner.classList.add('hidden');
    if (btnText) btnText.style.display = 'inline';
    
    // Show success message
    showNotification('Backtest completed successfully!', 'success');
  }, 2000);
}

function updateBacktestResults() {
  const results = appData.backtestResults;
  
  // Add some randomization to simulate new results
  const winRate = (results.winRate + (Math.random() - 0.5) * 10).toFixed(1);
  const avgPL = Math.round(results.avgPL + (Math.random() - 0.5) * 500);
  const maxDrawdown = (results.maxDrawdown + (Math.random() - 0.5) * 3).toFixed(1);
  const riskReward = (results.riskRewardRatio + (Math.random() - 0.5) * 0.5).toFixed(2);
  const sharpe = (results.sharpeRatio + (Math.random() - 0.5) * 0.3).toFixed(2);
  const totalReturn = (results.totalReturn + (Math.random() - 0.5) * 8).toFixed(1);
  
  document.getElementById('win-rate').textContent = `${winRate}%`;
  document.getElementById('avg-pl').textContent = `₹${avgPL.toLocaleString()}`;
  document.getElementById('max-drawdown').textContent = `${maxDrawdown}%`;
  document.getElementById('risk-reward').textContent = riskReward;
  document.getElementById('sharpe-ratio').textContent = sharpe;
  document.getElementById('total-return').textContent = `${totalReturn}%`;
}

function displayMonthlyReturns() {
  const container = document.getElementById('monthly-returns-table');
  const returns = appData.backtestResults.monthlyReturns;
  
  container.innerHTML = '';
  
  returns.forEach(item => {
    const returnItem = document.createElement('div');
    returnItem.className = 'return-item';
    
    const returnClass = item.return >= 0 ? 'positive' : 'negative';
    const returnSymbol = item.return >= 0 ? '+' : '';
    
    returnItem.innerHTML = `
      <span class="return-month">${item.month}</span>
      <span class="return-value ${returnClass}">${returnSymbol}${item.return}%</span>
    `;
    
    container.appendChild(returnItem);
  });
}

// Scenario Simulation Tab - Fixed
function initializeScenarioTab() {
  const scenarioTabs = document.querySelectorAll('.scenario-tab-btn');
  const scenarioContents = document.querySelectorAll('.scenario-content');
  
  scenarioTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const targetScenario = tab.getAttribute('data-scenario');
      
      scenarioTabs.forEach(t => t.classList.remove('active'));
      scenarioContents.forEach(c => c.classList.remove('active'));
      
      tab.classList.add('active');
      const targetContent = document.getElementById(`${targetScenario}-scenarios`);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  // Initialize scenario grids
  populateHistoricalScenarios();
  populateTechnicalPatterns();
  initializeCustomScenario();

  // Run scenario test button
  const runBtn = document.getElementById('run-scenario-test');
  if (runBtn) {
    runBtn.addEventListener('click', (e) => {
      e.preventDefault();
      runScenarioTests();
    });
  }
}

function populateHistoricalScenarios() {
  const container = document.getElementById('crisis-scenarios');
  if (!container) return;
  
  const crises = appData.scenarios.historicalCrises;
  
  crises.forEach((crisis, index) => {
    const scenarioItem = document.createElement('div');
    scenarioItem.className = 'scenario-item';
    scenarioItem.dataset.scenario = `crisis-${index}`;
    
    scenarioItem.innerHTML = `
      <div class="scenario-name">${crisis.name}</div>
      <div class="scenario-details">
        Impact: <span class="scenario-impact">${crisis.impact}</span><br>
        Duration: ${crisis.duration}
      </div>
    `;
    
    scenarioItem.addEventListener('click', () => {
      document.querySelectorAll('#crisis-scenarios .scenario-item').forEach(item => {
        item.classList.remove('selected');
      });
      scenarioItem.classList.add('selected');
    });
    
    container.appendChild(scenarioItem);
  });
}

function populateTechnicalPatterns() {
  const container = document.getElementById('pattern-scenarios');
  if (!container) return;
  
  const patterns = appData.scenarios.technicalPatterns;
  
  patterns.forEach((pattern, index) => {
    const scenarioItem = document.createElement('div');
    scenarioItem.className = 'scenario-item';
    scenarioItem.dataset.scenario = `pattern-${index}`;
    
    const trendIndicator = pattern.bullish ? '📈' : '📉';
    
    scenarioItem.innerHTML = `
      <div class="scenario-name">${trendIndicator} ${pattern.name}</div>
      <div class="scenario-details">
        Success Rate: <span class="pattern-success-rate">${pattern.successRate}</span><br>
        Trend: ${pattern.bullish ? 'Bullish' : 'Bearish'}
      </div>
    `;
    
    scenarioItem.addEventListener('click', () => {
      document.querySelectorAll('#pattern-scenarios .scenario-item').forEach(item => {
        item.classList.remove('selected');
      });
      scenarioItem.classList.add('selected');
    });
    
    container.appendChild(scenarioItem);
  });
}

function initializeCustomScenario() {
  const sliders = [
    { id: 'banking', valueId: 'banking-value', suffix: '%' },
    { id: 'it', valueId: 'it-value', suffix: '%' },
    { id: 'volatility', valueId: 'volatility-value', suffix: '%' }
  ];
  
  sliders.forEach(slider => {
    const sliderEl = document.getElementById(`${slider.id}-slider`);
    const valueEl = document.getElementById(slider.valueId);
    
    if (sliderEl && valueEl) {
      sliderEl.addEventListener('input', () => {
        const value = parseInt(sliderEl.value);
        const sign = value >= 0 ? '+' : '';
        valueEl.textContent = `${sign}${value}${slider.suffix}`;
      });
    }
  });

  const customBtn = document.getElementById('run-custom-scenario');
  if (customBtn) {
    customBtn.addEventListener('click', (e) => {
      e.preventDefault();
      runScenarioTests();
    });
  }
}

function runScenarioTests() {
  const button = document.getElementById('run-scenario-test');
  const spinner = button?.querySelector('.loading-spinner');
  const btnText = button?.querySelector('.btn-text');
  
  if (button) {
    button.classList.add('loading');
    if (spinner) spinner.classList.remove('hidden');
    if (btnText) btnText.style.display = 'none';
  }
  
  setTimeout(() => {
    updateScenarioResults();
    updateResilienceChart();
    
    if (button) {
      button.classList.remove('loading');
      if (spinner) spinner.classList.add('hidden');
      if (btnText) btnText.style.display = 'inline';
    }
    
    showNotification('Scenario analysis completed!', 'success');
  }, 2500);
}

function updateScenarioResults() {
  const container = document.getElementById('scenario-metrics');
  if (!container) return;
  
  const scenarioResults = [
    { name: 'Market Crash Resilience', score: Math.floor(Math.random() * 20) + 80, level: 'high' },
    { name: 'Volatility Adaptation', score: Math.floor(Math.random() * 25) + 65, level: 'medium' },
    { name: 'Pattern Recognition', score: Math.floor(Math.random() * 15) + 85, level: 'high' },
    { name: 'Sector Rotation Impact', score: Math.floor(Math.random() * 20) + 65, level: 'medium' }
  ];
  
  container.innerHTML = '';
  
  scenarioResults.forEach(result => {
    const resultItem = document.createElement('div');
    resultItem.className = 'resilience-score';
    
    resultItem.innerHTML = `
      <span class="resilience-name">${result.name}</span>
      <span class="resilience-value ${result.level}">${result.score}%</span>
    `;
    
    container.appendChild(resultItem);
  });
}

// Predictive Testing Tab - Fixed
function initializePredictiveTab() {
  initializeProbabilitySliders();
  
  const predictiveBtn = document.getElementById('run-predictive-test');
  if (predictiveBtn) {
    predictiveBtn.addEventListener('click', (e) => {
      e.preventDefault();
      runPredictiveTest();
    });
  }
  
  const exportBtn = document.getElementById('export-monte-carlo');
  if (exportBtn) {
    exportBtn.addEventListener('click', (e) => {
      e.preventDefault();
      exportMonteCarlo();
    });
  }
  
  updateAnalystInsights();
}

function initializeProbabilitySliders() {
  const sliders = ['sideways', 'uptrend', 'crash'];
  
  sliders.forEach(type => {
    const slider = document.getElementById(`${type}-prob`);
    const value = document.getElementById(`${type}-value`);
    
    if (slider && value) {
      slider.addEventListener('input', () => {
        value.textContent = `${slider.value}%`;
        normalizeProbabilities(type);
      });
    }
  });
}

function normalizeProbabilities(changedSlider) {
  const sliders = ['sideways', 'uptrend', 'crash'];
  const values = {};
  let total = 0;
  
  // Get current values
  sliders.forEach(type => {
    const slider = document.getElementById(`${type}-prob`);
    if (slider) {
      values[type] = parseInt(slider.value);
      total += values[type];
    }
  });
  
  // If total exceeds 100, adjust other sliders proportionally
  if (total > 100) {
    const excess = total - 100;
    const otherSliders = sliders.filter(s => s !== changedSlider);
    
    otherSliders.forEach(type => {
      if (values[type] !== undefined) {
        const reduction = Math.floor((values[type] / (total - values[changedSlider])) * excess);
        const newValue = Math.max(0, values[type] - reduction);
        
        const slider = document.getElementById(`${type}-prob`);
        const valueDisplay = document.getElementById(`${type}-value`);
        
        if (slider) slider.value = newValue;
        if (valueDisplay) valueDisplay.textContent = `${newValue}%`;
      }
    });
  }
}

function runPredictiveTest() {
  const button = document.getElementById('run-predictive-test');
  const spinner = button?.querySelector('.loading-spinner');
  const btnText = button?.querySelector('.btn-text');
  
  if (button) {
    button.classList.add('loading');
    if (spinner) spinner.classList.remove('hidden');
    if (btnText) btnText.style.display = 'none';
  }
  
  setTimeout(() => {
    updatePredictiveResults();
    updateMonteCarloChart();
    updateAnalystCompatibility();
    
    if (button) {
      button.classList.remove('loading');
      if (spinner) spinner.classList.add('hidden');
      if (btnText) btnText.style.display = 'inline';
    }
    
    showNotification('Expected value analysis completed!', 'success');
  }, 3000);
}

function updatePredictiveResults() {
  const results = appData.monteCarloResults;
  
  // Add some randomization
  const expectedReturn = (results.expectedReturn + (Math.random() - 0.5) * 5).toFixed(1);
  const probability = (results.probabilityOfProfit + (Math.random() - 0.5) * 10).toFixed(1);
  const bestCase = (results.bestCase + (Math.random() - 0.5) * 10).toFixed(1);
  const worstCase = (results.worstCase + (Math.random() - 0.5) * 5).toFixed(1);
  
  const expectedEl = document.getElementById('expected-return');
  const probabilityEl = document.getElementById('profit-probability');
  const bestEl = document.getElementById('best-case');
  const worstEl = document.getElementById('worst-case');
  
  if (expectedEl) expectedEl.textContent = `${expectedReturn}%`;
  if (probabilityEl) probabilityEl.textContent = `${probability}%`;
  if (bestEl) bestEl.textContent = `+${bestCase}%`;
  if (worstEl) worstEl.textContent = `${worstCase}%`;
}

function updateAnalystCompatibility() {
  const selectedAnalyst = document.getElementById('analyst-select')?.value;
  const analysts = appData.analysts;
  const analyst = analysts.find(a => a.name.toLowerCase().includes(selectedAnalyst || 'zerodha'));
  
  const scoreValue = document.querySelector('.score-value');
  const compatibilityScore = Math.floor(Math.random() * 20) + 80; // 80-99%
  if (scoreValue) scoreValue.textContent = `${compatibilityScore}%`;
  
  updateAnalystInsights(analyst);
}

function updateAnalystInsights(analyst = null) {
  const container = document.getElementById('analyst-insights');
  if (!container) return;
  
  if (!analyst) {
    const selectedAnalyst = document.getElementById('analyst-select')?.value || 'zerodha';
    analyst = appData.analysts.find(a => a.name.toLowerCase().includes(selectedAnalyst));
  }
  
  const insights = [
    { label: 'Forecast Alignment', value: `${Math.floor(Math.random() * 15) + 80}%` },
    { label: 'Risk Tolerance Match', value: 'High' },
    { label: 'Recommended Position Size', value: `${Math.floor(Math.random() * 10) + 10}%` },
    { label: 'Confidence Level', value: analyst?.accuracy || '73%' }
  ];
  
  container.innerHTML = '';
  
  insights.forEach(insight => {
    const insightItem = document.createElement('div');
    insightItem.className = 'insight-item';
    
    insightItem.innerHTML = `
      <span class="insight-label">${insight.label}:</span>
      <span class="insight-value">${insight.value}</span>
    `;
    
    container.appendChild(insightItem);
  });
}

// Chart Initialization and Updates
function initializeCharts() {
  initializeEquityChart();
}

function initializeEquityChart() {
  const ctx = document.getElementById('equity-chart')?.getContext('2d');
  if (!ctx) return;
  
  const equityCurve = appData.backtestResults.equityCurve;
  
  equityChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: equityCurve.map(point => new Date(point.date).toLocaleDateString()),
      datasets: [{
        label: 'Portfolio Value',
        data: equityCurve.map(point => point.value),
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#f5f5f5'
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#a7a9a9'
          },
          grid: {
            color: 'rgba(167, 169, 169, 0.2)'
          }
        },
        y: {
          ticks: {
            color: '#a7a9a9',
            callback: function(value) {
              return '₹' + value.toLocaleString();
            }
          },
          grid: {
            color: 'rgba(167, 169, 169, 0.2)'
          }
        }
      }
    }
  });
}

function initializeResilienceChart() {
  const ctx = document.getElementById('resilience-chart')?.getContext('2d');
  if (!ctx) return;
  
  resilienceChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Market Crashes', 'Volatility Spikes', 'Sector Rotation', 'Technical Patterns', 'Economic Events'],
      datasets: [{
        label: 'Strategy Resilience',
        data: [85, 72, 68, 91, 76],
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.2)',
        borderWidth: 2,
        pointBackgroundColor: '#1FB8CD'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#f5f5f5'
          }
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: {
            color: '#a7a9a9'
          },
          grid: {
            color: 'rgba(167, 169, 169, 0.2)'
          },
          pointLabels: {
            color: '#f5f5f5'
          }
        }
      }
    }
  });
}

function initializeMonteCarloChart() {
  const ctx = document.getElementById('monte-carlo-chart')?.getContext('2d');
  if (!ctx) return;
  
  // Generate normal distribution data for Monte Carlo simulation
  const data = [];
  const labels = [];
  
  for (let i = -30; i <= 50; i += 2) {
    labels.push(`${i}%`);
    // Simulate normal distribution around expected return
    const prob = Math.exp(-0.5 * Math.pow((i - 15.3) / 12, 2));
    data.push(prob * 100);
  }
  
  monteCarloChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Probability Distribution',
        data: data,
        borderColor: '#FFC185',
        backgroundColor: 'rgba(255, 193, 133, 0.2)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#f5f5f5'
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Return (%)',
            color: '#f5f5f5'
          },
          ticks: {
            color: '#a7a9a9'
          },
          grid: {
            color: 'rgba(167, 169, 169, 0.2)'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Probability',
            color: '#f5f5f5'
          },
          ticks: {
            color: '#a7a9a9'
          },
          grid: {
            color: 'rgba(167, 169, 169, 0.2)'
          }
        }
      }
    }
  });
}

function updateEquityChart() {
  if (equityChart) {
    // Simulate new data based on form inputs
    const newData = generateEquityCurveData();
    equityChart.data.datasets[0].data = newData.values;
    equityChart.data.labels = newData.labels;
    equityChart.update();
  }
}

function updateResilienceChart() {
  if (resilienceChart) {
    // Update with new resilience scores
    const newScores = [
      Math.floor(Math.random() * 20) + 80,
      Math.floor(Math.random() * 25) + 65,
      Math.floor(Math.random() * 20) + 70,
      Math.floor(Math.random() * 15) + 85,
      Math.floor(Math.random() * 20) + 75
    ];
    
    resilienceChart.data.datasets[0].data = newScores;
    resilienceChart.update();
  }
}

function updateMonteCarloChart() {
  if (monteCarloChart) {
    // Update with new probability distribution
    const expectedReturnEl = document.getElementById('expected-return');
    const expectedReturn = expectedReturnEl ? parseFloat(expectedReturnEl.textContent) : 15.3;
    const newData = [];
    
    for (let i = -30; i <= 50; i += 2) {
      const prob = Math.exp(-0.5 * Math.pow((i - expectedReturn) / 12, 2));
      newData.push(prob * 100);
    }
    
    monteCarloChart.data.datasets[0].data = newData;
    monteCarloChart.update();
  }
}

// Utility Functions
function generateEquityCurveData() {
  const startDateEl = document.getElementById('start-date');
  const endDateEl = document.getElementById('end-date');
  const capitalEl = document.getElementById('capital');
  
  const startDate = new Date(startDateEl?.value || '2024-01-01');
  const endDate = new Date(endDateEl?.value || '2024-06-30');
  const capital = parseInt(capitalEl?.value || '100000');
  
  const data = { labels: [], values: [] };
  let currentValue = capital;
  let currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    data.labels.push(currentDate.toLocaleDateString());
    
    // Simulate random walk with slight upward bias
    const dailyReturn = (Math.random() - 0.48) * 0.02; // -1% to +1% daily
    currentValue *= (1 + dailyReturn);
    data.values.push(Math.round(currentValue));
    
    currentDate.setDate(currentDate.getDate() + 7); // Weekly data points
  }
  
  return data;
}

// Export Functions with improved feedback
function exportChart() {
  if (equityChart) {
    const url = equityChart.toBase64Image();
    const link = document.createElement('a');
    link.href = url;
    link.download = 'equity_curve.png';
    link.click();
    showNotification('Equity curve chart exported successfully!', 'success');
  }
}

function exportMonthlyReturns() {
  const returns = appData.backtestResults.monthlyReturns;
  let csv = 'Month,Return\n';
  
  returns.forEach(item => {
    csv += `${item.month},${item.return}%\n`;
  });
  
  downloadCSV(csv, 'monthly_returns.csv');
  showNotification('Monthly returns exported as CSV!', 'success');
}

function exportMonteCarlo() {
  if (monteCarloChart) {
    const url = monteCarloChart.toBase64Image();
    const link = document.createElement('a');
    link.href = url;
    link.download = 'monte_carlo_simulation.png';
    link.click();
    showNotification('Monte Carlo chart exported successfully!', 'success');
  }
}

function downloadCSV(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

// Notification system
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    padding: var(--space-12) var(--space-16);
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    max-width: 300px;
    font-size: var(--font-size-sm);
    color: var(--color-text);
  `;
  
  if (type === 'success') {
    notification.style.borderColor = 'var(--color-success)';
    notification.style.borderLeftWidth = '4px';
  } else if (type === 'error') {
    notification.style.borderColor = 'var(--color-error)';
    notification.style.borderLeftWidth = '4px';
  }
  
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 3000);
}