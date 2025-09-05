// QuantLens Settings Application

// Application Data (from provided JSON)
const settingsData = {
  "brokers": [
    {
      "id": "zerodha",
      "name": "Zerodha",
      "logo": "🟢",
      "status": "connected",
      "connection_type": "Live Trading",
      "api_key": "ZD-****-****-1234",
      "permissions": ["trading", "portfolio", "historical_data"],
      "last_sync": "2025-09-05T19:10:00Z",
      "features": ["Auto Square-off", "Bracket Orders", "Real-time Data"]
    },
    {
      "id": "upstox",
      "name": "Upstox",
      "logo": "🔴",
      "status": "disconnected",
      "connection_type": "Not Connected",
      "api_key": "",
      "permissions": [],
      "last_sync": null,
      "features": ["Mobile Trading", "Algorithm Trading", "Market Data"]
    },
    {
      "id": "angel_one",
      "name": "Angel One",
      "logo": "🟡",
      "status": "connected",
      "connection_type": "Paper Trading",
      "api_key": "AO-****-****-5678",
      "permissions": ["portfolio", "historical_data"],
      "last_sync": "2025-09-05T18:45:00Z",
      "features": ["Smart API", "Research Reports", "Portfolio Analytics"]
    },
    {
      "id": "icici_direct",
      "name": "ICICI Direct",
      "logo": "⚪",
      "status": "not_configured",
      "connection_type": "Not Configured",
      "api_key": "",
      "permissions": [],
      "last_sync": null,
      "features": ["3-in-1 Account", "Margin Trading", "IPO Applications"]
    },
    {
      "id": "hdfc_securities",
      "name": "HDFC Securities",
      "logo": "🔵",
      "status": "connected",
      "connection_type": "Data Only",
      "api_key": "HD-****-****-9012",
      "permissions": ["portfolio", "historical_data"],
      "last_sync": "2025-09-05T19:05:00Z",
      "features": ["Research Analysis", "Market Screeners", "Portfolio Insights"]
    }
  ],
  "indicator_settings": {
    "presets": [
      {
        "name": "Conservative",
        "description": "Safer trading with confirmed signals",
        "settings": {
          "rsi_period": 14,
          "rsi_overbought": 70,
          "rsi_oversold": 30,
          "macd_fast": 12,
          "macd_slow": 26,
          "macd_signal": 9,
          "ema_short": 20,
          "ema_long": 50,
          "volume_threshold": 1.5
        }
      },
      {
        "name": "Aggressive",
        "description": "Quick signals for active trading",
        "settings": {
          "rsi_period": 7,
          "rsi_overbought": 80,
          "rsi_oversold": 20,
          "macd_fast": 5,
          "macd_slow": 13,
          "macd_signal": 9,
          "ema_short": 9,
          "ema_long": 21,
          "volume_threshold": 2.0
        }
      },
      {
        "name": "Swing Trading",
        "description": "Medium-term trend following",
        "settings": {
          "rsi_period": 21,
          "rsi_overbought": 75,
          "rsi_oversold": 25,
          "macd_fast": 19,
          "macd_slow": 39,
          "macd_signal": 9,
          "ema_short": 50,
          "ema_long": 200,
          "volume_threshold": 1.8
        }
      }
    ],
    "current_preset": "Conservative",
    "custom_indicators": [
      {
        "name": "Bollinger Bands",
        "enabled": true,
        "settings": {"period": 20, "std_dev": 2}
      },
      {
        "name": "Stochastic",
        "enabled": false,
        "settings": {"k_period": 14, "d_period": 3}
      }
    ]
  },
  "notification_settings": {
    "email": {
      "enabled": true,
      "address": "trader@example.com",
      "frequency": "immediate"
    },
    "sms": {
      "enabled": false,
      "number": "+91-9876543210",
      "frequency": "critical_only"
    },
    "push": {
      "enabled": true,
      "frequency": "all"
    },
    "in_app": {
      "enabled": true,
      "sound": true,
      "popup": true
    },
    "trading_hours_only": false,
    "alert_cooldown": 300
  },
  "trading_settings": {
    "default_order_type": "limit",
    "position_sizing": "fixed_amount",
    "default_quantity": 100,
    "stop_loss_percentage": 2.0,
    "take_profit_percentage": 4.0,
    "auto_square_off": true,
    "square_off_time": "15:20",
    "bracket_orders": true,
    "paper_trading": false
  },
  "portfolio_settings": {
    "default_view": "performance",
    "pnl_calculation": "fifo",
    "currency": "INR",
    "benchmark": "NIFTY50",
    "risk_free_rate": 6.5,
    "max_position_size": 10.0,
    "sector_limit": 25.0,
    "show_unrealized": true,
    "show_charges": true
  },
  "data_settings": {
    "primary_provider": "NSE Live",
    "backup_provider": "BSE Real-time",
    "refresh_interval": 1,
    "historical_period": "5Y",
    "intraday_interval": "1m",
    "auto_sync": true,
    "data_retention": "1Y",
    "export_format": "CSV"
  },
  "system_settings": {
    "theme": "dark",
    "language": "English",
    "timezone": "Asia/Kolkata",
    "date_format": "DD/MM/YYYY",
    "number_format": "Indian",
    "performance_mode": "balanced",
    "cache_enabled": true,
    "animations": true,
    "keyboard_shortcuts": true
  },
  "account_info": {
    "user_id": "QL_USER_12345",
    "plan": "Professional",
    "subscription_status": "Active",
    "expiry_date": "2026-09-05",
    "api_calls_used": 8547,
    "api_calls_limit": 50000,
    "storage_used": "2.3 GB",
    "storage_limit": "10 GB"
  }
};

// Application State
let currentSection = 'brokers';
let currentBroker = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing QuantLens Settings...');
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  renderCurrentSection();
  
  console.log('QuantLens Settings initialized successfully');
}

// Setup Event Listeners
function setupEventListeners() {
  // Settings navigation - Fixed event delegation
  const navItems = document.querySelectorAll('.settings-nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const section = this.getAttribute('data-section');
      console.log('Switching to section:', section);
      switchSection(section);
    });
  });
  
  // Search functionality - Fixed implementation
  const searchInput = document.getElementById('settings-search');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // Modal event listeners
  setupModalEventListeners();
  
  // Close modals on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

function setupModalEventListeners() {
  const brokerModal = document.getElementById('broker-modal');
  const brokerCloseBtn = document.getElementById('broker-modal-close');
  const brokerTestBtn = document.getElementById('broker-test-connection');
  const brokerSaveBtn = document.getElementById('broker-save');
  
  if (brokerCloseBtn) {
    brokerCloseBtn.addEventListener('click', closeBrokerModal);
  }
  
  if (brokerTestBtn) {
    brokerTestBtn.addEventListener('click', testBrokerConnection);
  }
  
  if (brokerSaveBtn) {
    brokerSaveBtn.addEventListener('click', saveBrokerConfiguration);
  }
  
  // Close modal on backdrop click
  if (brokerModal) {
    brokerModal.addEventListener('click', function(e) {
      if (e.target === brokerModal || e.target.classList.contains('modal-backdrop')) {
        closeBrokerModal();
      }
    });
  }
}

// Section Navigation - Fixed implementation
function switchSection(sectionName) {
  console.log('switchSection called with:', sectionName);
  
  // Update navigation active state
  document.querySelectorAll('.settings-nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  const activeNavItem = document.querySelector(`[data-section="${sectionName}"]`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
  }
  
  // Update content sections
  document.querySelectorAll('.settings-section').forEach(section => {
    section.classList.remove('active');
  });
  
  const targetSection = document.getElementById(`${sectionName}-section`);
  if (targetSection) {
    targetSection.classList.add('active');
    currentSection = sectionName;
    renderCurrentSection();
    console.log('Section switched successfully to:', sectionName);
  } else {
    console.error('Target section not found:', `${sectionName}-section`);
  }
}

function renderCurrentSection() {
  console.log('Rendering section:', currentSection);
  
  switch(currentSection) {
    case 'brokers':
      renderBrokers();
      break;
    case 'indicators':
      renderIndicators();
      break;
    case 'trading':
      renderTradingSettings();
      break;
    case 'notifications':
      renderNotificationSettings();
      break;
    case 'data':
      renderDataSettings();
      break;
    case 'portfolio':
      renderPortfolioSettings();
      break;

    case 'account':
      renderAccountInfo();
      break;
    case 'system':
      renderSystemSettings();
      break;
    default:
      console.warn('Unknown section:', currentSection);
  }
}

// Render Brokers Section
function renderBrokers() {
  const container = document.getElementById('brokers-grid');
  if (!container) return;
  
  container.innerHTML = settingsData.brokers.map(broker => {
    const lastSync = broker.last_sync ? 
      new Date(broker.last_sync).toLocaleString() : 'Never';
    
    return `
      <div class="broker-card">
        <div class="broker-header">
          <div class="broker-info">
            <div class="broker-logo">${broker.logo}</div>
            <h3 class="broker-name">${broker.name}</h3>
          </div>
          <span class="broker-status ${broker.status}">${broker.status.replace('_', ' ')}</span>
        </div>
        <div class="broker-details">
          <div class="broker-detail">
            <span class="broker-detail-label">Connection Type:</span>
            <span class="broker-detail-value">${broker.connection_type}</span>
          </div>
          <div class="broker-detail">
            <span class="broker-detail-label">API Key:</span>
            <span class="broker-detail-value">${broker.api_key || 'Not Set'}</span>
          </div>
          <div class="broker-detail">
            <span class="broker-detail-label">Permissions:</span>
            <span class="broker-detail-value">${broker.permissions.join(', ') || 'None'}</span>
          </div>
          <div class="broker-detail">
            <span class="broker-detail-label">Last Sync:</span>
            <span class="broker-detail-value">${lastSync}</span>
          </div>
          <div class="broker-detail">
            <span class="broker-detail-label">Features:</span>
            <span class="broker-detail-value">${broker.features.join(', ')}</span>
          </div>
        </div>
        <div class="broker-actions">
          ${broker.status === 'connected' ? 
            `<button class="btn btn--secondary btn--sm" onclick="disconnectBroker('${broker.id}')">Disconnect</button>` :
            `<button class="btn btn--primary btn--sm" onclick="configureBroker('${broker.id}')">Configure</button>`
          }
          ${broker.status === 'connected' ? 
            `<button class="btn btn--outline btn--sm" onclick="testBrokerConnection('${broker.id}')">Test</button>` : ''
          }
        </div>
      </div>
    `;
  }).join('');
}

// Render Indicators Section - Fixed preset selection
function renderIndicators() {
  const presetsContainer = document.getElementById('presets-grid');
  const customContainer = document.getElementById('custom-indicators-list');
  
  if (presetsContainer) {
    presetsContainer.innerHTML = settingsData.indicator_settings.presets.map(preset => {
      const isActive = preset.name === settingsData.indicator_settings.current_preset;
      return `
        <div class="preset-card ${isActive ? 'active' : ''}" onclick="selectPreset('${preset.name}')">
          <div class="preset-name">${preset.name}</div>
          <div class="preset-description">${preset.description}</div>
          <div class="preset-settings">
            <div class="preset-setting">
              <span>RSI Period:</span>
              <span>${preset.settings.rsi_period}</span>
            </div>
            <div class="preset-setting">
              <span>MACD Fast:</span>
              <span>${preset.settings.macd_fast}</span>
            </div>
            <div class="preset-setting">
              <span>EMA Short:</span>
              <span>${preset.settings.ema_short}</span>
            </div>
            <div class="preset-setting">
              <span>Volume:</span>
              <span>${preset.settings.volume_threshold}x</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
  
  if (customContainer) {
    customContainer.innerHTML = settingsData.indicator_settings.custom_indicators.map((indicator, index) => `
      <div class="custom-indicator-item">
        <div class="indicator-toggle">
          <div class="toggle-switch ${indicator.enabled ? 'active' : ''}" 
               onclick="toggleCustomIndicator(${index})"></div>
          <span>${indicator.name}</span>
        </div>
        <button class="btn btn--outline btn--sm" onclick="configureIndicator(${index})">
          Configure
        </button>
      </div>
    `).join('');
  }
}

// Render Trading Settings
function renderTradingSettings() {
  const container = document.getElementById('trading-form');
  if (!container) return;
  
  const settings = settingsData.trading_settings;
  
  container.innerHTML = `
    <div class="form-section">
      <h3>Order Settings</h3>
      <div class="form-group">
        <label class="form-label">Default Order Type</label>
        <select class="form-control" id="default-order-type">
          <option value="market" ${settings.default_order_type === 'market' ? 'selected' : ''}>Market</option>
          <option value="limit" ${settings.default_order_type === 'limit' ? 'selected' : ''}>Limit</option>
          <option value="stop_loss" ${settings.default_order_type === 'stop_loss' ? 'selected' : ''}>Stop Loss</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Position Sizing</label>
        <select class="form-control" id="position-sizing">
          <option value="fixed_amount" ${settings.position_sizing === 'fixed_amount' ? 'selected' : ''}>Fixed Amount</option>
          <option value="percentage" ${settings.position_sizing === 'percentage' ? 'selected' : ''}>Percentage</option>
          <option value="risk_based" ${settings.position_sizing === 'risk_based' ? 'selected' : ''}>Risk Based</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Default Quantity</label>
        <input type="number" class="form-control" id="default-quantity" value="${settings.default_quantity}">
      </div>
    </div>
    
    <div class="form-section">
      <h3>Risk Management</h3>
      <div class="form-group">
        <label class="form-label">Stop Loss Percentage</label>
        <input type="number" class="form-control" id="stop-loss-percentage" 
               value="${settings.stop_loss_percentage}" min="0" max="100" step="0.1">
      </div>
      <div class="form-group">
        <label class="form-label">Take Profit Percentage</label>
        <input type="number" class="form-control" id="take-profit-percentage" 
               value="${settings.take_profit_percentage}" min="0" max="100" step="0.1">
      </div>
      <div class="form-group">
        <label class="form-label">Auto Square-off Time</label>
        <input type="time" class="form-control" id="square-off-time" value="${settings.square_off_time}">
      </div>
    </div>
    
    <div class="form-section">
      <h3>Trading Options</h3>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.auto_square_off ? 'active' : ''}" 
               onclick="toggleSetting('auto_square_off')"></div>
          <span>Auto Square-off</span>
        </div>
      </div>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.bracket_orders ? 'active' : ''}" 
               onclick="toggleSetting('bracket_orders')"></div>
          <span>Bracket Orders</span>
        </div>
      </div>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.paper_trading ? 'active' : ''}" 
               onclick="toggleSetting('paper_trading')"></div>
          <span>Paper Trading Mode</span>
        </div>
      </div>
    </div>
    
    <div class="form-section" style="grid-column: 1 / -1;">
      <div style="display: flex; gap: 12px; justify-content: flex-end;">
        <button class="btn btn--secondary" onclick="resetTradingSettings()">Reset to Default</button>
        <button class="btn btn--primary" onclick="saveTradingSettings()">Save Changes</button>
      </div>
    </div>
  `;
}

// Render Notification Settings
function renderNotificationSettings() {
  const container = document.getElementById('notification-settings');
  if (!container) return;
  
  const settings = settingsData.notification_settings;
  
  container.innerHTML = `
    <div class="notification-method">
      <div class="method-header">
        <h3 class="method-title">Email Notifications</h3>
        <div class="toggle-switch ${settings.email.enabled ? 'active' : ''}" 
             onclick="toggleNotificationMethod('email')"></div>
      </div>
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input type="email" class="form-control" value="${settings.email.address}">
      </div>
      <div class="form-group">
        <label class="form-label">Frequency</label>
        <select class="form-control">
          <option value="immediate" ${settings.email.frequency === 'immediate' ? 'selected' : ''}>Immediate</option>
          <option value="hourly" ${settings.email.frequency === 'hourly' ? 'selected' : ''}>Hourly Digest</option>
          <option value="daily" ${settings.email.frequency === 'daily' ? 'selected' : ''}>Daily Digest</option>
        </select>
      </div>
    </div>
    
    <div class="notification-method">
      <div class="method-header">
        <h3 class="method-title">SMS Notifications</h3>
        <div class="toggle-switch ${settings.sms.enabled ? 'active' : ''}" 
             onclick="toggleNotificationMethod('sms')"></div>
      </div>
      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input type="tel" class="form-control" value="${settings.sms.number}">
      </div>
      <div class="form-group">
        <label class="form-label">Frequency</label>
        <select class="form-control">
          <option value="critical_only" ${settings.sms.frequency === 'critical_only' ? 'selected' : ''}>Critical Only</option>
          <option value="important" ${settings.sms.frequency === 'important' ? 'selected' : ''}>Important</option>
          <option value="all" ${settings.sms.frequency === 'all' ? 'selected' : ''}>All</option>
        </select>
      </div>
    </div>
    
    <div class="notification-method">
      <div class="method-header">
        <h3 class="method-title">Push Notifications</h3>
        <div class="toggle-switch ${settings.push.enabled ? 'active' : ''}" 
             onclick="toggleNotificationMethod('push')"></div>
      </div>
      <div class="form-group">
        <label class="form-label">Frequency</label>
        <select class="form-control">
          <option value="all" ${settings.push.frequency === 'all' ? 'selected' : ''}>All</option>
          <option value="important" ${settings.push.frequency === 'important' ? 'selected' : ''}>Important</option>
          <option value="critical_only" ${settings.push.frequency === 'critical_only' ? 'selected' : ''}>Critical Only</option>
        </select>
      </div>
    </div>
    
    <div class="notification-method">
      <div class="method-header">
        <h3 class="method-title">In-App Notifications</h3>
        <div class="toggle-switch ${settings.in_app.enabled ? 'active' : ''}" 
             onclick="toggleNotificationMethod('in_app')"></div>
      </div>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.in_app.sound ? 'active' : ''}" 
               onclick="toggleInAppSetting('sound')"></div>
          <span>Sound Notifications</span>
        </div>
      </div>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.in_app.popup ? 'active' : ''}" 
               onclick="toggleInAppSetting('popup')"></div>
          <span>Popup Notifications</span>
        </div>
      </div>
    </div>
    
    <div class="notification-method" style="grid-column: 1 / -1;">
      <h3>Global Settings</h3>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.trading_hours_only ? 'active' : ''}" 
               onclick="toggleGlobalSetting('trading_hours_only')"></div>
          <span>Trading Hours Only</span>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Alert Cooldown (seconds)</label>
        <input type="number" class="form-control" value="${settings.alert_cooldown}" min="0" max="3600">
      </div>
      <div style="margin-top: 20px;">
        <button class="btn btn--primary" onclick="saveNotificationSettings()">Save Changes</button>
      </div>
    </div>
  `;
}

// Render other sections
function renderDataSettings() {
  const container = document.getElementById('data-settings');
  if (!container) return;
  
  const settings = settingsData.data_settings;
  container.innerHTML = `
    <div class="form-section">
      <h3>Data Providers</h3>
      <div class="form-group">
        <label class="form-label">Primary Provider</label>
        <select class="form-control">
          <option value="NSE Live" ${settings.primary_provider === 'NSE Live' ? 'selected' : ''}>NSE Live</option>
          <option value="BSE Real-time">BSE Real-time</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Refresh Interval (seconds)</label>
        <input type="number" class="form-control" value="${settings.refresh_interval}" min="1" max="60">
      </div>
    </div>
    <div class="form-section">
      <h3>Data Settings</h3>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.auto_sync ? 'active' : ''}" onclick="toggleDataSetting('auto_sync')"></div>
          <span>Auto Sync</span>
        </div>
      </div>
      <div style="margin-top: 20px;">
        <button class="btn btn--primary" onclick="saveDataSettings()">Save Changes</button>
      </div>
    </div>
  `;
}

function renderPortfolioSettings() {
  const container = document.getElementById('portfolio-settings');
  if (!container) return;
  
  const settings = settingsData.portfolio_settings;
  container.innerHTML = `
    <div class="form-section">
      <h3>Display Settings</h3>
      <div class="form-group">
        <label class="form-label">Default View</label>
        <select class="form-control">
          <option value="performance" ${settings.default_view === 'performance' ? 'selected' : ''}>Performance</option>
          <option value="holdings">Holdings</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Currency</label>
        <select class="form-control">
          <option value="INR" ${settings.currency === 'INR' ? 'selected' : ''}>INR</option>
          <option value="USD">USD</option>
        </select>
      </div>
    </div>
    <div class="form-section">
      <h3>Risk Settings</h3>
      <div class="form-group">
        <label class="form-label">Max Position Size (%)</label>
        <input type="number" class="form-control" value="${settings.max_position_size}" min="1" max="100">
      </div>
      <div style="margin-top: 20px;">
        <button class="btn btn--primary" onclick="savePortfolioSettings()">Save Changes</button>
      </div>
    </div>
  `;
}

function renderAccountInfo() {
  const container = document.getElementById('account-info');
  if (!container) return;
  
  const account = settingsData.account_info;
  const usagePercent = (account.api_calls_used / account.api_calls_limit) * 100;
  
  container.innerHTML = `
    <div class="account-card">
      <h3>Account Details</h3>
      <div class="account-details">
        <div class="account-detail">
          <span>User ID:</span>
          <span>${account.user_id}</span>
        </div>
        <div class="account-detail">
          <span>Plan:</span>
          <span class="plan-badge">${account.plan}</span>
        </div>
        <div class="account-detail">
          <span>Status:</span>
          <span>${account.subscription_status}</span>
        </div>
        <div class="account-detail">
          <span>Expires:</span>
          <span>${new Date(account.expiry_date).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
    
    <div class="account-card">
      <h3>Usage Statistics</h3>
      <div class="account-details">
        <div class="account-detail">
          <span>API Calls:</span>
          <span>${account.api_calls_used.toLocaleString()} / ${account.api_calls_limit.toLocaleString()}</span>
        </div>
        <div class="account-detail">
          <span>Usage:</span>
          <span>${usagePercent.toFixed(1)}%</span>
        </div>
        <div class="account-detail">
          <span>Storage Used:</span>
          <span>${account.storage_used} / ${account.storage_limit}</span>
        </div>
        <div style="margin-top: 16px;">
          <button class="btn btn--primary btn--sm">Upgrade Plan</button>
        </div>
      </div>
    </div>
  `;
}

function renderSystemSettings() {
  const container = document.getElementById('system-settings');
  if (!container) return;
  
  const settings = settingsData.system_settings;
  container.innerHTML = `
    <div class="form-section">
      <h3>Appearance</h3>
      <div class="form-group">
        <label class="form-label">Theme</label>
        <select class="form-control" id="theme-select">
          <option value="light" ${settings.theme === 'light' ? 'selected' : ''}>Light</option>
          <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>Dark</option>
          <option value="auto" ${settings.theme === 'auto' ? 'selected' : ''}>Auto</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Language</label>
        <select class="form-control">
          <option value="English" ${settings.language === 'English' ? 'selected' : ''}>English</option>
          <option value="Hindi">Hindi</option>
        </select>
      </div>
    </div>
    <div class="form-section">
      <h3>Performance</h3>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.animations ? 'active' : ''}" onclick="toggleSystemSetting('animations')"></div>
          <span>Animations</span>
        </div>
      </div>
      <div class="form-group">
        <div class="indicator-toggle">
          <div class="toggle-switch ${settings.cache_enabled ? 'active' : ''}" onclick="toggleSystemSetting('cache_enabled')"></div>
          <span>Cache Enabled</span>
        </div>
      </div>
      <div style="margin-top: 20px;">
        <button class="btn btn--primary" onclick="saveSystemSettings()">Save Changes</button>
      </div>
    </div>
  `;
}

// Broker Functions
function configureBroker(brokerId) {
  currentBroker = brokerId;
  const broker = settingsData.brokers.find(b => b.id === brokerId);
  
  const modal = document.getElementById('broker-modal');
  const title = document.getElementById('broker-modal-title');
  const apiKeyInput = document.getElementById('broker-api-key');
  const connectionType = document.getElementById('broker-connection-type');
  
  if (title) title.textContent = `Configure ${broker.name}`;
  if (apiKeyInput) apiKeyInput.value = broker.api_key;
  if (connectionType) connectionType.value = broker.connection_type.toLowerCase().replace(' ', '_');
  
  // Set permissions checkboxes
  const checkboxes = document.querySelectorAll('#broker-form input[type="checkbox"]');
  checkboxes.forEach(cb => {
    cb.checked = broker.permissions.includes(cb.value);
  });
  
  modal.classList.remove('hidden');
}

function disconnectBroker(brokerId) {
  const broker = settingsData.brokers.find(b => b.id === brokerId);
  if (broker) {
    broker.status = 'disconnected';
    broker.connection_type = 'Not Connected';
    broker.api_key = '';
    broker.permissions = [];
    broker.last_sync = null;
    
    renderBrokers();
    showSuccessMessage(`${broker.name} disconnected successfully`);
  }
}

function testBrokerConnection(brokerId) {
  const button = event ? event.target : document.getElementById('broker-test-connection');
  if (button) {
    button.disabled = true;
    button.textContent = 'Testing...';
    
    setTimeout(() => {
      button.disabled = false;
      button.textContent = 'Test Connection';
      showSuccessMessage('Connection test successful');
    }, 2000);
  }
}

function saveBrokerConfiguration() {
  if (!currentBroker) return;
  
  const broker = settingsData.brokers.find(b => b.id === currentBroker);
  const apiKey = document.getElementById('broker-api-key').value;
  const connectionType = document.getElementById('broker-connection-type').value;
  const permissions = Array.from(document.querySelectorAll('#broker-form input[type="checkbox"]:checked'))
    .map(cb => cb.value);
  
  if (broker && apiKey) {
    broker.api_key = apiKey.substring(0, 2) + '-****-****-' + apiKey.slice(-4);
    broker.connection_type = connectionType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    broker.status = 'connected';
    broker.permissions = permissions;
    broker.last_sync = new Date().toISOString();
    
    closeBrokerModal();
    renderBrokers();
    showSuccessMessage(`${broker.name} configured successfully`);
  }
}

function closeBrokerModal() {
  document.getElementById('broker-modal').classList.add('hidden');
  currentBroker = null;
}

// Settings Functions - Fixed preset selection
function selectPreset(presetName) {
  event.stopPropagation();
  settingsData.indicator_settings.current_preset = presetName;
  renderIndicators();
  showSuccessMessage(`Preset "${presetName}" selected`);
}

function toggleCustomIndicator(index) {
  settingsData.indicator_settings.custom_indicators[index].enabled = 
    !settingsData.indicator_settings.custom_indicators[index].enabled;
  renderIndicators();
}

function toggleSetting(settingName) {
  settingsData.trading_settings[settingName] = !settingsData.trading_settings[settingName];
  renderTradingSettings();
}

function toggleNotificationMethod(method) {
  settingsData.notification_settings[method].enabled = 
    !settingsData.notification_settings[method].enabled;
  renderNotificationSettings();
}

function toggleSystemSetting(setting) {
  settingsData.system_settings[setting] = !settingsData.system_settings[setting];
  renderSystemSettings();
}

function toggleDataSetting(setting) {
  settingsData.data_settings[setting] = !settingsData.data_settings[setting];
  renderDataSettings();
}

// Save Functions
function saveTradingSettings() {
  showSuccessMessage('Trading settings saved successfully');
}

function saveNotificationSettings() {
  showSuccessMessage('Notification settings saved successfully');
}

function saveDataSettings() {
  showSuccessMessage('Data settings saved successfully');
}

function savePortfolioSettings() {
  showSuccessMessage('Portfolio settings saved successfully');
}

function saveSystemSettings() {
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    settingsData.system_settings.theme = themeSelect.value;
  }
  showSuccessMessage('System settings saved successfully');
}

// Utility Functions - Fixed search implementation
function handleSearch(event) {
  const query = event.target.value.toLowerCase();
  const navItems = document.querySelectorAll('.settings-nav-item');
  
  if (!query) {
    // Show all sections when search is empty
    navItems.forEach(item => {
      item.style.display = 'flex';
    });
    return;
  }
  
  // Hide/show navigation items based on search
  navItems.forEach(item => {
    const sectionName = item.textContent.toLowerCase();
    const section = item.getAttribute('data-section');
    
    // Check if section content matches search
    let hasMatch = sectionName.includes(query);
    
    // Also check section content for matches
    if (!hasMatch && section) {
      const sectionElement = document.getElementById(`${section}-section`);
      if (sectionElement) {
        const content = sectionElement.textContent.toLowerCase();
        hasMatch = content.includes(query);
      }
    }
    
    item.style.display = hasMatch ? 'flex' : 'none';
  });
}

function showSuccessMessage(message) {
  const messageEl = document.getElementById('success-message');
  const textEl = messageEl.querySelector('.success-text');
  
  if (textEl) textEl.textContent = message;
  
  messageEl.classList.remove('hidden');
  messageEl.classList.add('show');
  
  setTimeout(() => {
    messageEl.classList.remove('show');
    setTimeout(() => messageEl.classList.add('hidden'), 300);
  }, 3000);
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.add('hidden');
  });
  currentBroker = null;
}

// Initialize on load
console.log('QuantLens Settings Application Loaded');