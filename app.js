// QuantLens Dashboard JavaScript

// Application Data
const dashboardData = {
  positions: [
    {
      symbol: "RELIANCE",
      name: "Reliance Industries",
      type: "Options Contract",
      current_price: 2347.78,
      day_change: -93.82,
      day_change_percent: -3.83,
      action: "BUY",
      strength: 75,
      custom_indicators: [
        {"name": "DELTA", "value": "N/A", "color": "gray"},
        {"name": "GAMMA", "value": "N/A", "color": "gray"},
        {"name": "THETA", "value": "N/A", "color": "gray"},
        {"name": "VEGA", "value": "N/A", "color": "gray"},
        {"name": "IV", "value": "undefined%", "color": "red"},
        {"name": "OI CHANGE", "value": "undefined", "color": "red"}
      ]
    },
    {
      symbol: "TCS",
      name: "Tata Consultancy Services",
      type: "Stock",
      current_price: 3808.00,
      day_change: -56.80,
      day_change_percent: -1.47,
      action: "HOLD",
      strength: 45,
      custom_indicators: [
        {"name": "RSI", "value": "32.8", "color": "red"},
        {"name": "MACD", "value": "bearish", "color": "red"},
        {"name": "EMA", "value": "below", "color": "red"},
        {"name": "VOLUME", "value": "Normal", "color": "blue"},
        {"name": "SUPPORT", "value": "₹3800", "color": "orange"},
        {"name": "RESISTANCE", "value": "₹3880", "color": "gray"}
      ]
    },
    {
      symbol: "HDFCBANK",
      name: "HDFC Bank Limited",
      type: "Stock",
      current_price: 1686.97,
      day_change: 58.02,
      day_change_percent: 3.24,
      action: "BUY",
      strength: 62,
      custom_indicators: [
        {"name": "RSI", "value": "58.2", "color": "blue"},
        {"name": "MACD", "value": "neutral", "color": "blue"},
        {"name": "EMA", "value": "converging", "color": "green"},
        {"name": "VOLUME", "value": "Surge", "color": "green"},
        {"name": "SUPPORT", "value": "₹1620", "color": "green"},
        {"name": "RESISTANCE", "value": "₹1660", "color": "orange"}
      ]
    },
    {
      symbol: "INFY",
      name: "Infosys Limited",
      type: "Stock",
      current_price: 1759.27,
      day_change: -42.48,
      day_change_percent: -2.36,
      action: "SELL",
      strength: 28,
      custom_indicators: [
        {"name": "RSI", "value": "41.7", "color": "red"},
        {"name": "MACD", "value": "bearish", "color": "red"},
        {"name": "EMA", "value": "below", "color": "red"},
        {"name": "VOLUME", "value": "Normal", "color": "blue"},
        {"name": "SUPPORT", "value": "₹1750", "color": "gray"},
        {"name": "RESISTANCE", "value": "₹1800", "color": "green"}
      ]
    },
    {
      symbol: "NIFTY25SEP24800CE",
      name: "NIFTY Options",
      type: "Options Contract",
      current_price: 145.32,
      day_change: 23.12,
      day_change_percent: 18.92,
      action: "BUY",
      strength: 82,
      custom_indicators: [
        {"name": "DELTA", "value": "0.68", "color": "green"},
        {"name": "GAMMA", "value": "0.012", "color": "green"},
        {"name": "THETA", "value": "-2.45", "color": "red"},
        {"name": "VEGA", "value": "0.23", "color": "blue"},
        {"name": "IV", "value": "18.5%", "color": "green"},
        {"name": "OI CHANGE", "value": "+15.2%", "color": "green"}
      ]
    }
  ],
  portfolio: {
    total_value: 2847650.75,
    day_change: 28476.85,
    day_change_percent: 1.01,
    total_return: 347650.75,
    total_return_percent: 13.91,
    invested_amount: 2500000,
    cash_balance: 125000,
    beta: 1.15,
    sharpe_ratio: 1.42,
    var_95: -45000,
    max_drawdown: -8.2,
    alpha: 2.4
  },
  sector_allocation: [
    {"sector": "Information Technology", "weight": 48.85, "value": 1391147.50, "change": -1.2},
    {"sector": "Banking", "weight": 30.90, "value": 879995, "change": 2.1},
    {"sector": "Oil & Gas", "weight": 17.26, "value": 491340, "change": -3.8},
    {"sector": "Cash", "weight": 4.39, "value": 125000, "change": 0.0}
  ],
  performance_data: [
    {"date": "2025-09-01", "value": 2819173.90},
    {"date": "2025-09-02", "value": 2834567.25},
    {"date": "2025-09-03", "value": 2825891.50},
    {"date": "2025-09-04", "value": 2841234.75},
    {"date": "2025-09-05", "value": 2847650.75}
  ],
  common_indicators: [
    {"name": "RSI Oversold (< 30)", "description": "Alert when RSI drops below 30"},
    {"name": "RSI Overbought (> 70)", "description": "Alert when RSI goes above 70"},
    {"name": "MACD Bullish Crossover", "description": "Signal line crosses above MACD line"},
    {"name": "EMA Golden Cross", "description": "20 EMA crosses above 50 EMA"},
    {"name": "Volume Surge (2x)", "description": "Volume exceeds 2x average"},
    {"name": "Support Break", "description": "Price breaks below support level"},
    {"name": "Resistance Break", "description": "Price breaks above resistance level"},
    {"name": "Options Greeks Alert", "description": "Delta, Gamma, Theta, Vega monitoring"},
    {"name": "IV Percentile", "description": "Implied volatility ranking"}
  ]
};

// Chart instances
let charts = {};

// Global state
let currentModalStock = null;
let selectedIndicators = [];

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing QuantLens Dashboard...');
  initializeDashboard();
});

function initializeDashboard() {
  try {
    renderPositions();
    renderPortfolioOverview();
    renderRiskMetrics();
    renderAlphaInsights();
    setupEventListeners();
    initializeCharts();
    
    // Start real-time updates
    startRealTimeUpdates();
    
    console.log('QuantLens Dashboard initialized successfully');
  } catch (error) {
    console.error('Error initializing dashboard:', error);
  }
}

// Render Position Intelligence Matrix
function renderPositions() {
  const container = document.getElementById('positions-container');
  if (!container) return;

  container.innerHTML = dashboardData.positions.map(position => `
    <div class="position-row">
      <div class="position-header">
        <div class="stock-info">
          <h3>${position.symbol}</h3>
          <div class="stock-type">${position.type}</div>
        </div>
        <div class="stock-price">
          ₹${formatPrice(position.current_price)}
          <div class="price-change ${position.day_change >= 0 ? 'positive' : 'negative'}">
            ${position.day_change >= 0 ? '+' : ''}${position.day_change.toFixed(2)} 
            (${position.day_change_percent.toFixed(2)}%)
          </div>
        </div>
        <div class="action-badge ${position.action.toLowerCase()}">
          ${position.action}
        </div>
        <div class="strength-meter">
          <div class="strength-value">${position.strength}%</div>
          <div class="strength-bar">
            <div class="strength-fill ${getStrengthClass(position.strength)}" 
                 style="width: ${position.strength}%"></div>
          </div>
        </div>
        <button class="add-indicator-btn" data-symbol="${position.symbol}">
          + Add Indicator
        </button>
        <button class="add-indicator-btn" data-symbol="${position.symbol}">
          + Edit Indicator
        </button>
      </div>
      <div class="indicators-grid">
        ${position.custom_indicators.map(indicator => `
          <div class="indicator-item">
            <div class="indicator-name">${indicator.name}</div>
            <div class="indicator-value ${indicator.color}">${indicator.value}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Add event listeners to the new buttons
  const addIndicatorBtns = container.querySelectorAll('.add-indicator-btn');
  addIndicatorBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const symbol = this.getAttribute('data-symbol');
      console.log('Opening modal for symbol:', symbol);
      openIndicatorModal(symbol);
    });
  });
}

function formatPrice(price) {
  if (price >= 1000) {
    return price.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }
  return price.toFixed(2);
}

function getStrengthClass(strength) {
  if (strength >= 70) return 'high';
  if (strength >= 40) return 'medium';
  return 'low';
}

// Render Portfolio Overview
function renderPortfolioOverview() {
  const portfolio = dashboardData.portfolio;
  
  // Portfolio value is already in HTML, update if needed
  const portfolioValue = document.querySelector('.portfolio-value');
  if (portfolioValue) {
    portfolioValue.textContent = `₹${formatLargeNumber(portfolio.total_value)}`;
  }
  
  // Update metric values
  const dayPLMetric = document.querySelector('.metric-item.positive .metric-value');
  if (dayPLMetric) {
    dayPLMetric.textContent = `+₹${formatLargeNumber(portfolio.day_change)} (+${portfolio.day_change_percent.toFixed(2)}%)`;
  }
  
  const totalReturnsMetric = document.querySelectorAll('.metric-item.positive .metric-value')[1];
  if (totalReturnsMetric) {
    totalReturnsMetric.textContent = `+₹${formatLargeNumber(portfolio.total_return)} (+${portfolio.total_return_percent.toFixed(2)}%)`;
  }
}

function formatLargeNumber(num) {
  if (num >= 10000000) {
    return (num / 10000000).toFixed(1) + ' Cr';
  } else if (num >= 100000) {
    return (num / 100000).toFixed(1) + ' L';
  }
  return num.toLocaleString('en-IN');
}

// Render Allocation Details
function renderAllocationDetails() {
  const container = document.getElementById('allocation-details');
  if (!container) return;

  container.innerHTML = dashboardData.sector_allocation.map(sector => `
    <div class="allocation-item">
      <div class="allocation-sector">${sector.sector}</div>
      <div class="allocation-weight">${sector.weight.toFixed(1)}%</div>
    </div>
  `).join('');
}

// Render Risk Metrics
function renderRiskMetrics() {
  const container = document.getElementById('risk-metrics');
  if (!container) return;

  const portfolio = dashboardData.portfolio;
  container.innerHTML = `
    <div class="risk-metric">
      <div class="risk-metric-label">Beta</div>
      <div class="risk-metric-value">${portfolio.beta}</div>
    </div>
    <div class="risk-metric">
      <div class="risk-metric-label">Sharpe Ratio</div>
      <div class="risk-metric-value">${portfolio.sharpe_ratio}</div>
    </div>
    <div class="risk-metric">
      <div class="risk-metric-label">VaR (95%)</div>
      <div class="risk-metric-value">₹${formatLargeNumber(Math.abs(portfolio.var_95))}</div>
    </div>
    <div class="risk-metric">
      <div class="risk-metric-label">Max Drawdown</div>
      <div class="risk-metric-value">${portfolio.max_drawdown}%</div>
    </div>
  `;
}

// Render Alpha Insights
function renderAlphaInsights() {
  const container = document.getElementById('alpha-insights');
  if (!container) return;

  const portfolio = dashboardData.portfolio;
  container.innerHTML = `
    <div class="alpha-item">
      <div class="alpha-label">Portfolio Alpha</div>
      <div class="alpha-value positive">+${portfolio.alpha.toFixed(1)}%</div>
    </div>
    <div class="alpha-item">
      <div class="alpha-label">vs NIFTY 50</div>
      <div class="alpha-value positive">+${(portfolio.alpha + 1.2).toFixed(1)}%</div>
    </div>
    <div class="alpha-item">
      <div class="alpha-label">vs Sector Avg</div>
      <div class="alpha-value positive">+${(portfolio.alpha - 0.8).toFixed(1)}%</div>
    </div>
    <div class="alpha-item">
      <div class="alpha-label">Information Ratio</div>
      <div class="alpha-value positive">${(portfolio.sharpe_ratio * 0.8).toFixed(2)}</div>
    </div>
  `;
}

// Initialize Charts
function initializeCharts() {
  setTimeout(() => {
    initializeAllocationChart();
    initializePerformanceChart();
    renderAllocationDetails();
  }, 100);
}

function initializeAllocationChart() {
  const ctx = document.getElementById('allocation-chart');
  if (!ctx || charts.allocation) return;

  try {
    charts.allocation = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: dashboardData.sector_allocation.map(s => s.sector),
        datasets: [{
          data: dashboardData.sector_allocation.map(s => s.weight),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
          borderColor: '#1F2121',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  } catch (error) {
    console.error('Error creating allocation chart:', error);
  }
}

function initializePerformanceChart() {
  const ctx = document.getElementById('performance-chart');
  if (!ctx || charts.performance) return;

  try {
    charts.performance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dashboardData.performance_data.map(d => new Date(d.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })),
        datasets: [{
          label: 'Portfolio Value',
          data: dashboardData.performance_data.map(d => d.value),
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#1FB8CD'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: false,
            grid: {
              color: 'rgba(119, 124, 124, 0.2)'
            },
            ticks: {
              color: '#A7A9A9',
              callback: function(value) {
                return '₹' + (value / 10000000).toFixed(1) + 'Cr';
              }
            }
          },
          x: {
            grid: {
              color: 'rgba(119, 124, 124, 0.2)'
            },
            ticks: {
              color: '#A7A9A9'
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
  } catch (error) {
    console.error('Error creating performance chart:', error);
  }
}

// Event Listeners
function setupEventListeners() {
  // Add Common Indicator Button
  const addCommonBtn = document.getElementById('add-common-indicator');
  if (addCommonBtn) {
    addCommonBtn.addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = "aichat.html";
  });
  }

  // Refresh Button
  const refreshBtn = document.getElementById('refresh-indicators');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', refreshIndicators);
  }

  // Modal Event Listeners
  setupModalEventListeners();
}

function setupModalEventListeners() {
  const modal = document.getElementById('indicator-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCancel = document.getElementById('modal-cancel');
  const modalConfirm = document.getElementById('modal-confirm');
  const strategyDescription = document.getElementById('strategy-description');

  if (modalClose) {
    modalClose.addEventListener('click', function(e) {
      e.preventDefault();
      closeIndicatorModal();
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
      e.preventDefault();
      closeIndicatorModal();
    });
  }

  if (modalCancel) {
    modalCancel.addEventListener('click', function(e) {
      e.preventDefault();
      closeIndicatorModal();
    });
  }

  if (modalConfirm) {
    modalConfirm.addEventListener('click', function(e) {
      e.preventDefault();
      confirmIndicators();
    });
  }

  if (strategyDescription) {
    strategyDescription.addEventListener('input', function(e) {
      analyzeStrategy();
    });
  }
}

// Modal Functions
function openIndicatorModal(symbol) {
  console.log('Opening indicator modal for:', symbol);
  currentModalStock = symbol;
  selectedIndicators = [];
  
  const modal = document.getElementById('indicator-modal');
  const stockNameElement = document.getElementById('modal-stock-name');
  
  if (modal) {
    console.log('Modal found, removing hidden class');
    modal.classList.remove('hidden');
    // Force display to ensure modal is visible
    modal.style.display = 'flex';
  } else {
    console.error('Modal element not found');
    return;
  }
  
  if (stockNameElement) {
    stockNameElement.textContent = symbol === 'ALL' ? 'All Stocks' : symbol;
  }
  
  renderCommonIndicators();
  clearDetectedIndicators();
  
  // Clear previous input
  const strategyInput = document.getElementById('strategy-description');
  if (strategyInput) {
    strategyInput.value = '';
  }
  
  console.log('Modal should now be visible');
}

function closeIndicatorModal() {
  console.log('Closing indicator modal');
  const modal = document.getElementById('indicator-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
  currentModalStock = null;
  selectedIndicators = [];
}

function renderCommonIndicators() {
  const container = document.getElementById('common-indicators-grid');
  if (!container) return;

  container.innerHTML = dashboardData.common_indicators.map((indicator, index) => `
    <div class="common-indicator-item" data-index="${index}">
      <div class="common-indicator-name">${indicator.name}</div>
      <p class="common-indicator-desc">${indicator.description}</p>
    </div>
  `).join('');

  // Add click event listeners
  const indicatorItems = container.querySelectorAll('.common-indicator-item');
  indicatorItems.forEach((item, index) => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      toggleCommonIndicator(index);
    });
  });
}

function toggleCommonIndicator(index) {
  const indicator = dashboardData.common_indicators[index];
  const element = document.querySelector(`[data-index="${index}"]`);
  
  if (!element) return;
  
  const existingIndex = selectedIndicators.findIndex(i => i.name === indicator.name);
  
  if (existingIndex !== -1) {
    selectedIndicators.splice(existingIndex, 1);
    element.classList.remove('selected');
  } else {
    selectedIndicators.push(indicator);
    element.classList.add('selected');
  }
  
  console.log('Selected indicators:', selectedIndicators.length);
}

function analyzeStrategy() {
  const strategyText = document.getElementById('strategy-description').value.toLowerCase();
  if (strategyText.length < 10) {
    clearDetectedIndicators();
    return;
  }

  const detectedIndicators = [];
  
  // Simple keyword detection
  if (strategyText.includes('rsi')) {
    detectedIndicators.push('RSI Analysis');
  }
  if (strategyText.includes('macd')) {
    detectedIndicators.push('MACD Signals');
  }
  if (strategyText.includes('ema') || strategyText.includes('moving average')) {
    detectedIndicators.push('EMA Trends');
  }
  if (strategyText.includes('volume')) {
    detectedIndicators.push('Volume Analysis');
  }
  if (strategyText.includes('support') || strategyText.includes('resistance')) {
    detectedIndicators.push('Support/Resistance');
  }
  if (strategyText.includes('bollinger')) {
    detectedIndicators.push('Bollinger Bands');
  }
  if (strategyText.includes('stochastic')) {
    detectedIndicators.push('Stochastic');
  }

  renderDetectedIndicators(detectedIndicators);
}

function renderDetectedIndicators(indicators) {
  const container = document.getElementById('indicators-list');
  if (!container) return;

  if (indicators.length === 0) {
    container.innerHTML = '<p style="color: #A7A9A9; font-style: italic;">Type your strategy to detect indicators...</p>';
    return;
  }

  container.innerHTML = indicators.map(indicator => `
    <div class="indicator-chip" data-indicator="${indicator}">
      ${indicator}
    </div>
  `).join('');

  // Add click event listeners
  const chips = container.querySelectorAll('.indicator-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', function(e) {
      e.preventDefault();
      const indicatorName = this.getAttribute('data-indicator');
      toggleDetectedIndicator(indicatorName);
    });
  });
}

function clearDetectedIndicators() {
  const container = document.getElementById('indicators-list');
  if (container) {
    container.innerHTML = '<p style="color: #A7A9A9; font-style: italic;">Type your strategy to detect indicators...</p>';
  }
}

function toggleDetectedIndicator(indicatorName) {
  const element = document.querySelector(`[data-indicator="${indicatorName}"]`);
  if (element) {
    element.classList.toggle('selected');
  }
}

function confirmIndicators() {
  if (selectedIndicators.length === 0) {
    alert('Please select at least one indicator.');
    return;
  }

  // Simulate adding indicators
  console.log('Adding indicators:', selectedIndicators, 'to', currentModalStock);
  
  // Show success message
  showSuccessMessage(`Successfully added ${selectedIndicators.length} indicator(s) to ${currentModalStock}`);

  closeIndicatorModal();
}

function refreshIndicators() {
  // Simulate refresh with random updates
  dashboardData.positions.forEach(position => {
    position.custom_indicators.forEach(indicator => {
      if (indicator.name === 'RSI') {
        indicator.value = (Math.random() * 100).toFixed(1);
        indicator.color = parseFloat(indicator.value) < 30 ? 'red' : 
                         parseFloat(indicator.value) > 70 ? 'red' : 'blue';
      }
    });
  });
  
  renderPositions();
  
  // Show refresh message
  showSuccessMessage('Indicators refreshed successfully', 'info');
}

function showSuccessMessage(message, type = 'success') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert-${type}`;
  alertDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#1FB8CD' : '#5B9BD5'};
    color: ${type === 'success' ? '#1F2121' : 'white'};
    padding: 12px 20px;
    border-radius: 6px;
    font-weight: 500;
    z-index: 1001;
    animation: slideIn 0.3s ease;
  `;
  alertDiv.textContent = message;
  document.body.appendChild(alertDiv);
  
  setTimeout(() => {
    if (alertDiv.parentNode) {
      alertDiv.parentNode.removeChild(alertDiv);
    }
  }, 3000);
}

// Real-time Updates
function startRealTimeUpdates() {
  setInterval(updateMarketData, 5000); // Update every 5 seconds
}

function updateMarketData() {
  // Simulate real-time price updates
  dashboardData.positions.forEach(position => {
    const change = (Math.random() - 0.5) * 0.02; // -1% to +1%
    const oldPrice = position.current_price;
    position.current_price = Math.max(0.01, oldPrice + (oldPrice * change));
    position.day_change = position.current_price - (oldPrice - position.day_change);
    position.day_change_percent = (position.day_change / (position.current_price - position.day_change)) * 100;
    
    // Update strength randomly
    position.strength = Math.max(1, Math.min(100, position.strength + (Math.random() - 0.5) * 5));
  });
  
  // Update portfolio value
  const totalChange = dashboardData.positions.reduce((sum, pos) => {
    return sum + (pos.day_change * 1000); // Assuming 1000 shares each
  }, 0);
  
  dashboardData.portfolio.day_change += totalChange * 0.1;
  dashboardData.portfolio.total_value += totalChange * 0.1;
  dashboardData.portfolio.day_change_percent = 
    (dashboardData.portfolio.day_change / (dashboardData.portfolio.total_value - dashboardData.portfolio.day_change)) * 100;
  
  // Re-render positions and portfolio
  renderPositions();
  renderPortfolioOverview();
}

// Add CSS animation for alerts
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);

console.log('QuantLens Dashboard JavaScript loaded successfully');