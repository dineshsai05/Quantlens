// QuantLens Trading Platform Application

// Application Data
const portfolioData = {
  total_value: 125750.50,
  day_change: 2850.25,
  day_change_percent: 2.32,
  total_return: 15750.50,
  total_return_percent: 14.31,
  cash_balance: 15250.00,
  margin_used: 25000.00,
  buying_power: 45500.00
};

const positions = [
  {symbol: "AAPL", quantity: 150, avg_cost: 175.50, current_price: 182.30, market_value: 27345, unrealized_pnl: 1020, sector: "Technology"},
  {symbol: "MSFT", quantity: 100, avg_cost: 380.25, current_price: 395.80, market_value: 39580, unrealized_pnl: 1555, sector: "Technology"},
  {symbol: "GOOGL", quantity: 50, avg_cost: 165.80, current_price: 172.45, market_value: 8622.50, unrealized_pnl: 332.50, sector: "Technology"},
  {symbol: "TSLA", quantity: 75, avg_cost: 220.15, current_price: 235.90, market_value: 17692.50, unrealized_pnl: 1181.25, sector: "Consumer Cyclical"},
  {symbol: "NVDA", quantity: 80, avg_cost: 450.30, current_price: 478.20, market_value: 38256, unrealized_pnl: 2232, sector: "Technology"},
  {symbol: "JPM", quantity: 60, avg_cost: 155.75, current_price: 162.40, market_value: 9744, unrealized_pnl: 399, sector: "Financial"},
  {symbol: "SPY", quantity: 25, avg_cost: 420.80, current_price: 438.95, market_value: 10973.75, unrealized_pnl: 453.75, sector: "ETF"}
];

const riskAlerts = [
  {id: 1, type: "High Concentration", message: "Technology sector exposure exceeds 70% of portfolio", severity: "high", timestamp: "2025-09-01T16:30:00Z"},
  {id: 2, type: "Volatility Alert", message: "TSLA volatility increased by 25% in last 3 days", severity: "medium", timestamp: "2025-09-01T15:45:00Z"},
  {id: 3, type: "Margin Warning", message: "Margin utilization approaching 60% threshold", severity: "low", timestamp: "2025-09-01T14:20:00Z"},
  {id: 4, type: "RSI Overbought", message: "AAPL RSI crossed above 75 - potential reversal", severity: "medium", timestamp: "2025-09-01T13:15:00Z"}
];

const tradeHistory = [
  {date: "2025-08-30", symbol: "AAPL", action: "BUY", quantity: 50, price: 181.25, pnl: 52.50, status: "Closed"},
  {date: "2025-08-29", symbol: "MSFT", action: "SELL", quantity: 25, price: 392.80, pnl: 315.00, status: "Closed"},
  {date: "2025-08-28", symbol: "NVDA", action: "BUY", quantity: 30, price: 475.20, pnl: 90.00, status: "Open"},
  {date: "2025-08-27", symbol: "TSLA", action: "SELL", quantity: 25, price: 242.15, pnl: -180.50, status: "Closed"},
  {date: "2025-08-26", symbol: "GOOGL", action: "BUY", quantity: 20, price: 168.90, pnl: 71.00, status: "Open"}
];

const backtestStrategies = [
  {name: "SMA Crossover", description: "Simple Moving Average crossover strategy", parameters: ["Short Period", "Long Period"]},
  {name: "RSI Mean Reversion", description: "RSI-based mean reversion strategy", parameters: ["RSI Period", "Oversold Level", "Overbought Level"]},
  {name: "MACD Momentum", description: "MACD momentum trading strategy", parameters: ["Fast EMA", "Slow EMA", "Signal Line"]},
  {name: "Bollinger Bands", description: "Bollinger Bands reversal strategy", parameters: ["Period", "Std Deviation"]}
];

const hedgingSuggestions = [
  {type: "Protective Put", symbol: "AAPL", strike: 175, expiry: "2025-10-15", cost: 485.00, protection: "Downside protection below $175"},
  {type: "Covered Call", symbol: "MSFT", strike: 410, expiry: "2025-10-15", premium: 320.00, protection: "Generate income, cap upside at $410"},
  {type: "Portfolio Hedge", symbol: "SQQQ", quantity: 50, cost: 1250.00, protection: "Tech sector downside hedge"}
];

const scenarios = [
  {name: "COVID-19 Crash (March 2020)", impact: -28.5, description: "Market crash due to pandemic"},
  {name: "2008 Financial Crisis", impact: -35.2, description: "Global financial meltdown"},
  {name: "Tech Bubble Burst (2000)", impact: -42.8, description: "Technology sector collapse"},
  {name: "Interest Rate Shock", impact: -15.3, description: "Sudden 2% rate increase"},
  {name: "Geopolitical Crisis", impact: -22.1, description: "Major geopolitical event"}
];

const performanceMetrics = {
  sharpe_ratio: 1.85,
  max_drawdown: -8.2,
  win_rate: 67.5,
  avg_win: 285.50,
  avg_loss: -165.25,
  profit_factor: 2.34,
  total_trades: 142,
  winning_trades: 96
};

const marketData = {
  indices: [
    {symbol: "SPY", price: 438.95, change: 5.25, change_percent: 1.21},
    {symbol: "QQQ", price: 378.30, change: 8.45, change_percent: 2.29},
    {symbol: "IWM", price: 198.75, change: -2.15, change_percent: -1.07},
    {symbol: "VIX", price: 18.45, change: -1.25, change_percent: -6.34}
  ]
};

// Application State
let currentModule = 'portfolio';
let charts = {};
let priceUpdateInterval;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing QuantLens Trading Platform...');
  initializeApp();
});

function initializeApp() {
  setupNavigation();
  initializePortfolioModule();
  initializeTradingModule();
  initializeRiskModule();
  initializeBacktestModule();
  initializeJournalModule();
  initializeHedgingModule();
  initializeScenariosModule();
  startRealTimeUpdates();
  
  console.log('QuantLens Platform initialized successfully');
}

// Navigation System
function setupNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  
  navButtons.forEach(button => {
    button.addEventListener('click', function() {
      const module = this.getAttribute('data-module');
      if (module && module !== currentModule) {
        switchModule(module);
      }
    });
  });
}

function switchModule(moduleName) {
  // Hide all modules
  const allModules = document.querySelectorAll('.module');
  const allNavButtons = document.querySelectorAll('.nav-btn');
  
  allModules.forEach(module => module.classList.remove('active'));
  allNavButtons.forEach(button => button.classList.remove('active'));
  
  // Show selected module
  const targetModule = document.getElementById(`${moduleName}-module`);
  const targetButton = document.querySelector(`[data-module="${moduleName}"]`);
  
  if (targetModule && targetButton) {
    targetModule.classList.add('active');
    targetButton.classList.add('active');
    currentModule = moduleName;
    
    // Trigger module-specific initialization if needed
    if (moduleName === 'portfolio') {
      initializePortfolioCharts();
    } else if (moduleName === 'risk') {
      initializeRiskCharts();
    }
  }
}

// Portfolio Module
function initializePortfolioModule() {
  renderHoldingsTable();
  renderPerformanceMetrics();
  initializePortfolioCharts();
  
  // Refresh button
  const refreshBtn = document.getElementById('refresh-portfolio');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function() {
      showLoadingOverlay();
      setTimeout(() => {
        updatePortfolioData();
        hideLoadingOverlay();
      }, 1500);
    });
  }
}

function renderHoldingsTable() {
  const tbody = document.getElementById('holdings-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = positions.map(position => `
    <tr>
      <td><strong>${position.symbol}</strong></td>
      <td>${position.quantity}</td>
      <td>$${position.avg_cost.toFixed(2)}</td>
      <td>$${position.current_price.toFixed(2)}</td>
      <td>$${position.market_value.toLocaleString()}</td>
      <td class="${position.unrealized_pnl >= 0 ? 'pnl-positive' : 'pnl-negative'}">
        $${position.unrealized_pnl.toFixed(2)}
      </td>
      <td>${position.sector}</td>
    </tr>
  `).join('');
}

function renderPerformanceMetrics() {
  const container = document.getElementById('metrics-grid');
  if (!container) return;
  
  const metrics = [
    {label: 'Sharpe Ratio', value: performanceMetrics.sharpe_ratio.toFixed(2)},
    {label: 'Max Drawdown', value: `${performanceMetrics.max_drawdown}%`},
    {label: 'Win Rate', value: `${performanceMetrics.win_rate}%`},
    {label: 'Avg Win', value: `$${performanceMetrics.avg_win}`},
    {label: 'Avg Loss', value: `$${performanceMetrics.avg_loss}`},
    {label: 'Profit Factor', value: performanceMetrics.profit_factor.toFixed(2)},
    {label: 'Total Trades', value: performanceMetrics.total_trades},
    {label: 'Winning Trades', value: performanceMetrics.winning_trades}
  ];
  
  container.innerHTML = metrics.map(metric => `
    <div class="metric-item">
      <div class="metric-label">${metric.label}</div>
      <div class="metric-value">${metric.value}</div>
    </div>
  `).join('');
}

function initializePortfolioCharts() {
  // Asset Allocation Chart
  const allocationCtx = document.getElementById('allocation-chart');
  if (allocationCtx) {
    if (charts.allocation) {
      charts.allocation.destroy();
    }
    
    const sectorData = positions.reduce((acc, position) => {
      acc[position.sector] = (acc[position.sector] || 0) + position.market_value;
      return acc;
    }, {});
    
    charts.allocation = new Chart(allocationCtx, {
      type: 'doughnut',
      data: {
        labels: Object.keys(sectorData),
        datasets: [{
          data: Object.values(sectorData),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true
            }
          }
        }
      }
    });
  }
  
  // Performance Chart
  const performanceCtx = document.getElementById('performance-chart');
  if (performanceCtx) {
    if (charts.performance) {
      charts.performance.destroy();
    }
    
    // Generate sample performance data
    const performanceData = generatePerformanceData();
    
    charts.performance = new Chart(performanceCtx, {
      type: 'line',
      data: {
        labels: performanceData.labels,
        datasets: [{
          label: 'Portfolio Value',
          data: performanceData.values,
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
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            }
          }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }
}

// Trading Module
function initializeTradingModule() {
  renderMarketData();
  renderRecentTrades();
  setupTradingForm();
}

function renderMarketData() {
  const container = document.getElementById('market-grid');
  if (!container) return;
  
  container.innerHTML = marketData.indices.map(index => `
    <div class="market-item">
      <div class="market-symbol">${index.symbol}</div>
      <div class="market-price">
        <div class="market-price-value">$${index.price}</div>
        <div class="market-price-change ${index.change >= 0 ? 'pnl-positive' : 'pnl-negative'}">
          ${index.change >= 0 ? '+' : ''}${index.change} (${index.change_percent >= 0 ? '+' : ''}${index.change_percent}%)
        </div>
      </div>
    </div>
  `).join('');
}

function renderRecentTrades() {
  const container = document.getElementById('trades-list');
  if (!container) return;
  
  const recentTrades = tradeHistory.slice(0, 5);
  
  container.innerHTML = recentTrades.map(trade => `
    <div class="trade-item ${trade.action.toLowerCase()}">
      <div class="trade-info">
        <div class="trade-symbol">${trade.symbol}</div>
        <div class="trade-details">${trade.action} ${trade.quantity} @ $${trade.price}</div>
      </div>
      <div class="trade-pnl ${trade.pnl >= 0 ? 'pnl-positive' : 'pnl-negative'}">
        ${trade.pnl >= 0 ? '+' : ''}$${trade.pnl}
      </div>
    </div>
  `).join('');
}

function setupTradingForm() {
  const buyBtn = document.querySelector('.buy-btn');
  const sellBtn = document.querySelector('.sell-btn');
  
  if (buyBtn) {
    buyBtn.addEventListener('click', function() {
      const symbol = document.getElementById('trade-symbol').value;
      const quantity = document.getElementById('trade-quantity').value;
      
      if (symbol && quantity) {
        executeTrade('BUY', symbol, quantity);
      }
    });
  }
  
  if (sellBtn) {
    sellBtn.addEventListener('click', function() {
      const symbol = document.getElementById('trade-symbol').value;
      const quantity = document.getElementById('trade-quantity').value;
      
      if (symbol && quantity) {
        executeTrade('SELL', symbol, quantity);
      }
    });
  }
}

function executeTrade(action, symbol, quantity) {
  showLoadingOverlay();
  
  // Simulate trade execution
  setTimeout(() => {
    const price = getRandomPrice();
    const newTrade = {
      date: new Date().toISOString().split('T')[0],
      symbol: symbol.toUpperCase(),
      action: action,
      quantity: parseInt(quantity),
      price: price,
      pnl: 0,
      status: 'Open'
    };
    
    tradeHistory.unshift(newTrade);
    renderRecentTrades();
    
    // Clear form
    document.getElementById('trade-symbol').value = '';
    document.getElementById('trade-quantity').value = '';
    
    hideLoadingOverlay();
    showNotification(`${action} order for ${quantity} ${symbol} executed at $${price}`);
  }, 1500);
}

// Risk Module
function initializeRiskModule() {
  renderRiskAlerts();
  initializeRiskCharts();
  updateRiskScore();
}

function renderRiskAlerts() {
  const container = document.getElementById('alerts-list');
  if (!container) return;
  
  container.innerHTML = riskAlerts.map(alert => `
    <div class="alert-item ${alert.severity}">
      <div class="alert-header">
        <span class="alert-type">${alert.type}</span>
        <span class="alert-severity ${alert.severity}">${alert.severity}</span>
      </div>
      <p class="alert-message">${alert.message}</p>
      <div class="alert-time">${formatTimestamp(alert.timestamp)}</div>
    </div>
  `).join('');
}

function initializeRiskCharts() {
  // Risk Gauge Chart
  const riskCtx = document.getElementById('risk-gauge');
  if (riskCtx) {
    if (charts.riskGauge) {
      charts.riskGauge.destroy();
    }
    
    charts.riskGauge = new Chart(riskCtx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [68, 32],
          backgroundColor: ['#FFC185', '#ECEBD5'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }
  
  // Risk Exposure Chart
  const exposureCtx = document.getElementById('risk-exposure-chart');
  if (exposureCtx) {
    if (charts.riskExposure) {
      charts.riskExposure.destroy();
    }
    
    const sectorExposure = positions.reduce((acc, position) => {
      acc[position.sector] = (acc[position.sector] || 0) + position.market_value;
      return acc;
    }, {});
    
    charts.riskExposure = new Chart(exposureCtx, {
      type: 'bar',
      data: {
        labels: Object.keys(sectorExposure),
        datasets: [{
          label: 'Exposure ($)',
          data: Object.values(sectorExposure),
          backgroundColor: '#1FB8CD',
          borderColor: '#1FB8CD',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '$' + (value / 1000).toFixed(0) + 'K';
              }
            }
          }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }
}

function updateRiskScore() {
  const riskScoreElement = document.getElementById('risk-score-value');
  if (riskScoreElement) {
    riskScoreElement.textContent = '68';
  }
}

// Backtest Module
function initializeBacktestModule() {
  renderStrategyOptions();
  setupBacktestForm();
}

function renderStrategyOptions() {
  const select = document.getElementById('strategy-select');
  if (!select) return;
  
  select.innerHTML = '<option value="">Select Strategy...</option>' +
    backtestStrategies.map(strategy => 
      `<option value="${strategy.name}">${strategy.name}</option>`
    ).join('');
  
  select.addEventListener('change', function() {
    const selectedStrategy = backtestStrategies.find(s => s.name === this.value);
    if (selectedStrategy) {
      renderStrategyParameters(selectedStrategy);
    }
  });
}

function renderStrategyParameters(strategy) {
  const container = document.getElementById('parameters-section');
  if (!container) return;
  
  container.innerHTML = `
    <h4>Strategy Parameters</h4>
    ${strategy.parameters.map(param => `
      <div class="parameter-group">
        <label class="form-label">${param}</label>
        <input type="number" class="form-control" placeholder="Enter value">
      </div>
    `).join('')}
  `;
}

function setupBacktestForm() {
  const runBtn = document.getElementById('run-backtest');
  if (runBtn) {
    runBtn.addEventListener('click', function() {
      const strategy = document.getElementById('strategy-select').value;
      if (strategy) {
        runBacktest(strategy);
      }
    });
  }
}

function runBacktest(strategy) {
  showLoadingOverlay();
  
  setTimeout(() => {
    const results = generateBacktestResults();
    renderBacktestResults(results);
    hideLoadingOverlay();
  }, 2000);
}

function renderBacktestResults(results) {
  const container = document.getElementById('backtest-results');
  if (!container) return;
  
  container.innerHTML = `
    <div class="card">
      <div class="card__header">
        <h3>Backtest Results</h3>
      </div>
      <div class="card__body">
        <div class="results-summary">
          <div class="result-card">
            <div class="result-label">Total Return</div>
            <div class="result-value">${results.totalReturn}%</div>
          </div>
          <div class="result-card">
            <div class="result-label">Sharpe Ratio</div>
            <div class="result-value">${results.sharpeRatio}</div>
          </div>
          <div class="result-card">
            <div class="result-label">Max Drawdown</div>
            <div class="result-value">${results.maxDrawdown}%</div>
          </div>
          <div class="result-card">
            <div class="result-label">Win Rate</div>
            <div class="result-value">${results.winRate}%</div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  container.classList.add('visible');
}

// Journal Module
function initializeJournalModule() {
  renderTradeHistory();
  renderAIInsights();
  setupTradeSearch();
}

function renderTradeHistory() {
  const tbody = document.getElementById('journal-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = tradeHistory.map(trade => `
    <tr>
      <td>${trade.date}</td>
      <td><strong>${trade.symbol}</strong></td>
      <td><span class="${trade.action.toLowerCase() === 'buy' ? 'pnl-positive' : 'pnl-negative'}">${trade.action}</span></td>
      <td>${trade.quantity}</td>
      <td>$${trade.price.toFixed(2)}</td>
      <td class="${trade.pnl >= 0 ? 'pnl-positive' : 'pnl-negative'}">
        ${trade.pnl >= 0 ? '+' : ''}$${trade.pnl.toFixed(2)}
      </td>
      <td><span class="status status--${trade.status.toLowerCase()}">${trade.status}</span></td>
    </tr>
  `).join('');
}

function renderAIInsights() {
  const container = document.getElementById('insights-list');
  if (!container) return;
  
  const insights = [
    {
      title: "Strong Technology Bias",
      text: "Your portfolio shows a 72% concentration in technology stocks. Consider diversification to reduce sector risk."
    },
    {
      title: "Momentum Strategy Pattern",
      text: "Analysis shows you tend to buy after 5%+ price increases. This momentum strategy has yielded positive results in 68% of cases."
    },
    {
      title: "Position Sizing Opportunity",
      text: "Your average winning trade is 73% larger than losing trades, suggesting good position sizing discipline."
    }
  ];
  
  container.innerHTML = insights.map(insight => `
    <div class="insight-item">
      <div class="insight-title">${insight.title}</div>
      <p class="insight-text">${insight.text}</p>
    </div>
  `).join('');
}

function setupTradeSearch() {
  const searchInput = document.getElementById('trade-search');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      filterTrades(this.value);
    });
  }
}

function filterTrades(searchTerm) {
  const tbody = document.getElementById('journal-tbody');
  const rows = tbody.querySelectorAll('tr');
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (text.includes(searchTerm.toLowerCase())) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// Hedging Module
function initializeHedgingModule() {
  renderHedgingSuggestions();
}

function renderHedgingSuggestions() {
  const container = document.getElementById('hedging-suggestions-list');
  if (!container) return;
  
  container.innerHTML = hedgingSuggestions.map(suggestion => {
    const costOrPremium = suggestion.cost || suggestion.premium;
    const costLabel = suggestion.cost ? 'Cost' : 'Premium';
    
    return `
      <div class="suggestion-item">
        <div class="suggestion-header">
          <span class="suggestion-type">${suggestion.type}</span>
          <span class="suggestion-cost">${costLabel}: $${costOrPremium}</span>
        </div>
        <div class="suggestion-details">
          <div class="suggestion-detail">
            <div class="detail-label">Symbol</div>
            <div class="detail-value">${suggestion.symbol}</div>
          </div>
          ${suggestion.strike ? `
            <div class="suggestion-detail">
              <div class="detail-label">Strike</div>
              <div class="detail-value">$${suggestion.strike}</div>
            </div>
          ` : ''}
          ${suggestion.expiry ? `
            <div class="suggestion-detail">
              <div class="detail-label">Expiry</div>
              <div class="detail-value">${suggestion.expiry}</div>
            </div>
          ` : ''}
          ${suggestion.quantity ? `
            <div class="suggestion-detail">
              <div class="detail-label">Quantity</div>
              <div class="detail-value">${suggestion.quantity}</div>
            </div>
          ` : ''}
        </div>
        <p class="suggestion-description">${suggestion.protection}</p>
      </div>
    `;
  }).join('');
}

// Scenarios Module
function initializeScenariosModule() {
  renderScenarios();
}

function renderScenarios() {
  const container = document.getElementById('scenarios-grid');
  if (!container) return;
  
  container.innerHTML = scenarios.map((scenario, index) => `
    <div class="scenario-card" data-scenario-index="${index}">
      <div class="scenario-header">
        <div class="scenario-name">${scenario.name}</div>
        <div class="scenario-impact">${scenario.impact}%</div>
      </div>
      <p class="scenario-description">${scenario.description}</p>
    </div>
  `).join('');
  
  // Add click handlers
  container.querySelectorAll('.scenario-card').forEach(card => {
    card.addEventListener('click', function() {
      const index = parseInt(this.getAttribute('data-scenario-index'));
      runScenarioSimulation(scenarios[index]);
    });
  });
}

function runScenarioSimulation(scenario) {
  showLoadingOverlay();
  
  setTimeout(() => {
    const portfolioImpact = portfolioData.total_value * (scenario.impact / 100);
    const newValue = portfolioData.total_value + portfolioImpact;
    
    renderSimulationResults(scenario, portfolioImpact, newValue);
    hideLoadingOverlay();
  }, 1500);
}

function renderSimulationResults(scenario, impact, newValue) {
  const container = document.getElementById('simulation-results');
  if (!container) return;
  
  container.innerHTML = `
    <div class="card">
      <div class="card__header">
        <h3>Simulation Results: ${scenario.name}</h3>
      </div>
      <div class="card__body">
        <div class="results-summary">
          <div class="result-card">
            <div class="result-label">Current Portfolio Value</div>
            <div class="result-value">$${portfolioData.total_value.toLocaleString()}</div>
          </div>
          <div class="result-card">
            <div class="result-label">Projected Impact</div>
            <div class="result-value" style="color: var(--color-error);">${impact < 0 ? '' : '+'}$${impact.toLocaleString()}</div>
          </div>
          <div class="result-card">
            <div class="result-label">New Portfolio Value</div>
            <div class="result-value">$${newValue.toLocaleString()}</div>
          </div>
          <div class="result-card">
            <div class="result-label">Percentage Change</div>
            <div class="result-value" style="color: var(--color-error);">${scenario.impact}%</div>
          </div>
        </div>
        <p style="margin-top: 20px; color: var(--color-text-secondary);">
          This simulation shows the potential impact of the ${scenario.name} scenario on your current portfolio.
        </p>
      </div>
    </div>
  `;
  
  container.classList.add('visible');
}

// Real-time Updates
function startRealTimeUpdates() {
  priceUpdateInterval = setInterval(() => {
    updateMarketPrices();
  }, 3000);
}

function updateMarketPrices() {
  // Simulate price updates
  positions.forEach(position => {
    const change = (Math.random() - 0.5) * 2; // Random change between -1 and 1
    position.current_price += change;
    position.market_value = position.quantity * position.current_price;
    position.unrealized_pnl = position.market_value - (position.quantity * position.avg_cost);
  });
  
  if (currentModule === 'portfolio') {
    renderHoldingsTable();
  }
}

// Utility Functions
function generatePerformanceData() {
  const labels = [];
  const values = [];
  const baseValue = 110000;
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString());
    
    const randomChange = (Math.random() - 0.5) * 2000;
    const value = baseValue + (i * 500) + randomChange;
    values.push(Math.round(value));
  }
  
  return { labels, values };
}

function generateBacktestResults() {
  return {
    totalReturn: (Math.random() * 50 + 10).toFixed(1),
    sharpeRatio: (Math.random() * 2 + 0.5).toFixed(2),
    maxDrawdown: -(Math.random() * 20 + 5).toFixed(1),
    winRate: (Math.random() * 30 + 50).toFixed(1)
  };
}

function getRandomPrice() {
  return (Math.random() * 500 + 50).toFixed(2);
}

function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString();
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);
}

function showLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.remove('hidden');
  }
}

function hideLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
}

function showNotification(message) {
  // Create temporary notification
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-success);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 1001;
    font-size: 14px;
    max-width: 300px;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

function updatePortfolioData() {
  // Simulate portfolio data updates
  positions.forEach(position => {
    const change = (Math.random() - 0.5) * 0.02; // 2% max change
    position.current_price *= (1 + change);
    position.market_value = position.quantity * position.current_price;
    position.unrealized_pnl = position.market_value - (position.quantity * position.avg_cost);
  });
  
  renderHoldingsTable();
  initializePortfolioCharts();
}

// Cleanup
window.addEventListener('beforeunload', function() {
  if (priceUpdateInterval) {
    clearInterval(priceUpdateInterval);
  }
  
  // Destroy charts
  Object.values(charts).forEach(chart => {
    if (chart && typeof chart.destroy === 'function') {
      chart.destroy();
    }
  });
});