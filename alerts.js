// QuantLens Alerts Dashboard Application

// Application Data
const alertsData = {
  "alert_summary": {
    "total_active": 12,
    "critical": 3,
    "todays_alerts": 28,
    "success_rate": 87.5
  },
  "active_alerts": [
    {
      "id": 1,
      "type": "price",
      "severity": "critical",
      "symbol": "TCS",
      "title": "Price Below Support",
      "message": "TCS price (₹3,745.20) dropped below support level of ₹3,800",
      "timestamp": "2025-09-05T18:45:00Z",
      "status": "active",
      "category": "Technical Analysis"
    },
    {
      "id": 2,
      "type": "indicator",
      "severity": "warning", 
      "symbol": "RELIANCE",
      "title": "Volume Surge Detected",
      "message": "RELIANCE volume increased by 150% above average",
      "timestamp": "2025-09-05T18:42:00Z",
      "status": "active",
      "category": "Volume Analysis"
    },
    {
      "id": 3,
      "type": "portfolio",
      "severity": "critical",
      "symbol": "PORTFOLIO",
      "title": "Daily Loss Limit Reached",
      "message": "Portfolio daily loss has reached 2% threshold (₹56,953)",
      "timestamp": "2025-09-05T18:40:00Z",
      "status": "active",
      "category": "Risk Management"
    },
    {
      "id": 4,
      "type": "indicator",
      "severity": "info",
      "symbol": "HDFCBANK",
      "title": "MACD Bullish Crossover",
      "message": "HDFCBANK MACD signal line crossed above MACD line",
      "timestamp": "2025-09-05T18:38:00Z",
      "status": "active",
      "category": "Technical Analysis"
    },
    {
      "id": 5,
      "type": "price",
      "severity": "info",
      "symbol": "NIFTY",
      "title": "Resistance Breakout",
      "message": "NIFTY broke above resistance level of 24,900",
      "timestamp": "2025-09-05T18:35:00Z",
      "status": "active",
      "category": "Index Movement"
    },
    {
      "id": 6,
      "type": "indicator",
      "severity": "warning",
      "symbol": "INFY",
      "title": "RSI Oversold",
      "message": "INFY RSI dropped to 28.5, indicating oversold condition",
      "timestamp": "2025-09-05T18:32:00Z",
      "status": "active",
      "category": "Technical Analysis"
    }
  ],
  "alert_history": [
    {
      "id": 101,
      "symbol": "WIPRO",
      "title": "Price Target Achieved",
      "message": "WIPRO reached target price of ₹465",
      "timestamp": "2025-09-05T17:15:00Z",
      "status": "resolved",
      "action_taken": "Acknowledged"
    },
    {
      "id": 102,
      "symbol": "ICICIBANK",
      "title": "Volume Spike",
      "message": "ICICIBANK volume exceeded 2x average",
      "timestamp": "2025-09-05T16:45:00Z",
      "status": "resolved",
      "action_taken": "Dismissed"
    }
  ],
  "alert_templates": [
    {
      "name": "RSI Oversold Alert",
      "description": "Alert when RSI drops below 30",
      "type": "indicator",
      "category": "Technical Analysis"
    },
    {
      "name": "Volume Surge Alert",
      "description": "Alert when volume exceeds 2x average",
      "type": "volume",
      "category": "Volume Analysis"
    },
    {
      "name": "Price Breakout Alert",
      "description": "Alert when price breaks support/resistance",
      "type": "price",
      "category": "Technical Analysis"
    },
    {
      "name": "Portfolio Loss Alert",
      "description": "Alert when daily loss exceeds threshold",
      "type": "portfolio",
      "category": "Risk Management"
    }
  ],
  "notification_settings": {
    "sound_enabled": true,
    "email_enabled": true,
    "sms_enabled": false,
    "push_enabled": true,
    "trading_hours_only": false
  }
};

// Application State
let currentAlertCategory = 'all';
let filteredAlerts = [...alertsData.active_alerts];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing QuantLens Alerts Dashboard...');
  initializeApp();
});

function initializeApp() {
  renderAlertSummary();
  renderAlertsList();
  renderAlertTemplates();
  renderAlertHistory();
  setupEventListeners();
  loadNotificationSettings();
  startRealTimeUpdates();
  
  console.log('QuantLens Alerts Dashboard initialized successfully');
}

// Setup Event Listeners
function setupEventListeners() {
  // Mobile menu toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      mobileMenuToggle.classList.toggle('active');
    });
  }
  
  // Alert category tabs
  const tabButtons = document.querySelectorAll('.tab-button');
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const category = this.getAttribute('data-category');
      switchAlertCategory(category);
    });
  });
  
  // Refresh alerts button
  const refreshBtn = document.getElementById('refresh-alerts');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', refreshAlerts);
  }
  
  // Create alert button
  const createAlertBtn = document.getElementById('create-alert-btn');
  if (createAlertBtn) {
    createAlertBtn.addEventListener('click', openCreateAlertDialog);
  }
  
  // Quick alert creation
  const createQuickAlertBtn = document.getElementById('create-quick-alert');
  if (createQuickAlertBtn) {
    createQuickAlertBtn.addEventListener('click', createQuickAlert);
  }
  
  // Alert settings button
  const alertSettingsBtn = document.getElementById('alert-settings-btn');
  if (alertSettingsBtn) {
    alertSettingsBtn.addEventListener('click', openAlertSettings);
  }
  
  // Export history button
  const exportHistoryBtn = document.getElementById('export-history');
  if (exportHistoryBtn) {
    exportHistoryBtn.addEventListener('click', exportAlertHistory);
  }
  
  // History filter
  const historyFilter = document.getElementById('history-filter');
  if (historyFilter) {
    historyFilter.addEventListener('change', filterAlertHistory);
  }
  
  // Notification settings
  const notificationCheckboxes = document.querySelectorAll('.notification-settings input[type="checkbox"]');
  notificationCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateNotificationSettings);
  });
}

// Render Alert Summary
function renderAlertSummary() {
  const summary = alertsData.alert_summary;
  
  const totalAlertsEl = document.getElementById('total-alerts');
  const criticalAlertsEl = document.getElementById('critical-alerts');
  const todaysAlertsEl = document.getElementById('todays-alerts');
  const successRateEl = document.getElementById('success-rate');
  
  if (totalAlertsEl) totalAlertsEl.textContent = summary.total_active;
  if (criticalAlertsEl) criticalAlertsEl.textContent = summary.critical;
  if (todaysAlertsEl) todaysAlertsEl.textContent = summary.todays_alerts;
  if (successRateEl) successRateEl.textContent = summary.success_rate + '%';
}

// Switch Alert Category
function switchAlertCategory(category) {
  currentAlertCategory = category;
  
  // Update tab buttons
  const tabButtons = document.querySelectorAll('.tab-button');
  tabButtons.forEach(button => {
    if (button.getAttribute('data-category') === category) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
  
  // Filter alerts
  if (category === 'all') {
    filteredAlerts = [...alertsData.active_alerts];
  } else {
    filteredAlerts = alertsData.active_alerts.filter(alert => alert.type === category);
  }
  
  renderAlertsList();
}

// Render Alerts List
function renderAlertsList() {
  const alertsList = document.getElementById('alerts-list');
  if (!alertsList) return;
  
  if (filteredAlerts.length === 0) {
    alertsList.innerHTML = `
      <div style="padding: var(--space-32); text-align: center; color: var(--color-text-secondary);">
        <p>No alerts found for the selected category.</p>
      </div>
    `;
    return;
  }
  
  alertsList.innerHTML = filteredAlerts.map(alert => {
    const timeAgo = getTimeAgo(new Date(alert.timestamp));
    
    return `
      <div class="alert-item" data-alert-id="${alert.id}">
        <div class="alert-main-content">
          <div class="alert-header">
            <div class="alert-severity ${alert.severity}">${alert.severity}</div>
            <div class="alert-symbol">${alert.symbol}</div>
          </div>
          <div class="alert-title">${alert.title}</div>
          <div class="alert-message">${alert.message}</div>
          <div class="alert-meta">
            <span class="alert-time">${timeAgo}</span>
            <span class="alert-category">${alert.category}</span>
          </div>
        </div>
        <div class="alert-actions">
          <button class="btn btn--primary btn--sm" onclick="acknowledgeAlert(${alert.id})" data-alert-id="${alert.id}">
            Acknowledge
          </button>
          <button class="btn btn--outline btn--sm" onclick="dismissAlert(${alert.id})" data-alert-id="${alert.id}">
            Dismiss
          </button>
          <button class="btn btn--secondary btn--sm" onclick="viewAlertDetails(${alert.id})" data-alert-id="${alert.id}">
            Details
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Alert Actions with improved feedback
function acknowledgeAlert(alertId) {
  const button = document.querySelector(`[onclick="acknowledgeAlert(${alertId})"]`);
  if (button) {
    button.classList.add('loading');
    button.disabled = true;
  }
  
  // Simulate processing delay
  setTimeout(() => {
    const alert = alertsData.active_alerts.find(a => a.id === alertId);
    if (alert) {
      // Move to history
      alertsData.alert_history.unshift({
        ...alert,
        status: 'acknowledged',
        action_taken: 'Acknowledged',
        timestamp: new Date().toISOString()
      });
      
      // Remove from active alerts
      alertsData.active_alerts = alertsData.active_alerts.filter(a => a.id !== alertId);
      
      // Update summary
      alertsData.alert_summary.total_active--;
      if (alert.severity === 'critical') {
        alertsData.alert_summary.critical--;
      }
      
      // Re-render
      renderAlertSummary();
      switchAlertCategory(currentAlertCategory);
      renderAlertHistory();
      
      showNotification(`Alert "${alert.title}" acknowledged successfully`, 'success');
    }
    
    if (button) {
      button.classList.remove('loading');
      button.disabled = false;
    }
  }, 800);
}

function dismissAlert(alertId) {
  const button = document.querySelector(`[onclick="dismissAlert(${alertId})"]`);
  if (button) {
    button.classList.add('loading');
    button.disabled = true;
  }
  
  // Simulate processing delay
  setTimeout(() => {
    const alert = alertsData.active_alerts.find(a => a.id === alertId);
    if (alert) {
      // Move to history
      alertsData.alert_history.unshift({
        ...alert,
        status: 'dismissed',
        action_taken: 'Dismissed',
        timestamp: new Date().toISOString()
      });
      
      // Remove from active alerts
      alertsData.active_alerts = alertsData.active_alerts.filter(a => a.id !== alertId);
      
      // Update summary
      alertsData.alert_summary.total_active--;
      if (alert.severity === 'critical') {
        alertsData.alert_summary.critical--;
      }
      
      // Re-render
      renderAlertSummary();
      switchAlertCategory(currentAlertCategory);
      renderAlertHistory();
      
      showNotification(`Alert "${alert.title}" dismissed`, 'info');
    }
    
    if (button) {
      button.classList.remove('loading');
      button.disabled = false;
    }
  }, 800);
}

function viewAlertDetails(alertId) {
  const button = document.querySelector(`[onclick="viewAlertDetails(${alertId})"]`);
  if (button) {
    button.classList.add('loading');
    button.disabled = true;
  }
  
  setTimeout(() => {
    const alert = alertsData.active_alerts.find(a => a.id === alertId);
    if (alert) {
      const alertDetails = `
Alert Details:

${alert.title}
${alert.message}

Symbol: ${alert.symbol}
Category: ${alert.category}
Severity: ${alert.severity.toUpperCase()}
Time: ${new Date(alert.timestamp).toLocaleString()}
Status: ${alert.status}
      `;
      
      alert(alertDetails);
      showNotification('Alert details displayed', 'info');
    }
    
    if (button) {
      button.classList.remove('loading');
      button.disabled = false;
    }
  }, 500);
}

// Render Alert Templates
function renderAlertTemplates() {
  const templatesList = document.getElementById('templates-list');
  if (!templatesList) return;
  
  templatesList.innerHTML = alertsData.alert_templates.map((template, index) => `
    <div class="template-item" onclick="useTemplate('${template.name}')" tabindex="0" data-template-index="${index}">
      <div class="template-name">${template.name}</div>
      <div class="template-description">${template.description}</div>
    </div>
  `).join('');
  
  // Add keyboard support for templates
  templatesList.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      const templateItem = e.target.closest('.template-item');
      if (templateItem) {
        e.preventDefault();
        templateItem.click();
      }
    }
  });
}

function useTemplate(templateName) {
  const template = alertsData.alert_templates.find(t => t.name === templateName);
  if (template) {
    // Auto-fill quick alert form
    const quickType = document.getElementById('quick-type');
    if (quickType && template.type) {
      quickType.value = template.type;
      
      // Visual feedback for selection
      quickType.style.borderColor = 'var(--color-primary)';
      setTimeout(() => {
        quickType.style.borderColor = '';
      }, 1500);
    }
    
    showNotification(`Template "${templateName}" applied to quick alert form`, 'success');
  }
}

// Create Quick Alert with improved validation
function createQuickAlert() {
  const symbolSelect = document.getElementById('quick-symbol');
  const typeSelect = document.getElementById('quick-type');
  const createButton = document.getElementById('create-quick-alert');
  
  if (!symbolSelect || !typeSelect) return;
  
  const symbol = symbolSelect.value;
  const type = typeSelect.value;
  
  if (!symbol) {
    showNotification('Please select a stock symbol', 'error');
    symbolSelect.focus();
    symbolSelect.style.borderColor = 'var(--color-error)';
    setTimeout(() => {
      symbolSelect.style.borderColor = '';
    }, 2000);
    return;
  }
  
  // Show loading state
  createButton.classList.add('loading');
  createButton.disabled = true;
  
  // Simulate alert creation delay
  setTimeout(() => {
    // Create new alert
    const newAlert = {
      id: Date.now(),
      type: type,
      severity: 'info',
      symbol: symbol,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Alert for ${symbol}`,
      message: `New ${type} alert created for ${symbol} - monitoring conditions`,
      timestamp: new Date().toISOString(),
      status: 'active',
      category: 'Custom Alert'
    };
    
    // Add to active alerts
    alertsData.active_alerts.unshift(newAlert);
    alertsData.alert_summary.total_active++;
    alertsData.alert_summary.todays_alerts++;
    
    // Reset form
    symbolSelect.value = '';
    typeSelect.value = 'price';
    
    // Re-render
    renderAlertSummary();
    switchAlertCategory(currentAlertCategory);
    
    // Remove loading state
    createButton.classList.remove('loading');
    createButton.disabled = false;
    
    showNotification(`Quick alert created successfully for ${symbol}`, 'success');
    
    // Highlight the new alert
    setTimeout(() => {
      const newAlertElement = document.querySelector(`[data-alert-id="${newAlert.id}"]`);
      if (newAlertElement) {
        newAlertElement.classList.add('new-alert');
        newAlertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  }, 1000);
}

// Render Alert History
function renderAlertHistory() {
  const historyList = document.getElementById('history-list');
  if (!historyList) return;
  
  if (alertsData.alert_history.length === 0) {
    historyList.innerHTML = `
      <div style="padding: var(--space-16); text-align: center; color: var(--color-text-secondary);">
        <p>No alert history available.</p>
      </div>
    `;
    return;
  }
  
  historyList.innerHTML = alertsData.alert_history.slice(0, 10).map(alert => {
    const timeAgo = getTimeAgo(new Date(alert.timestamp));
    
    return `
      <div class="history-item">
        <div class="history-info">
          <div class="history-symbol">${alert.symbol}</div>
          <div class="history-title">${alert.title}</div>
          <div class="history-message">${alert.message}</div>
          <div class="history-time">${timeAgo}</div>
        </div>
        <div class="history-status">${alert.action_taken || alert.status}</div>
      </div>
    `;
  }).join('');
}

// Load Notification Settings
function loadNotificationSettings() {
  const settings = alertsData.notification_settings;
  
  const soundCheckbox = document.getElementById('sound-enabled');
  const emailCheckbox = document.getElementById('email-enabled');
  const pushCheckbox = document.getElementById('push-enabled');
  
  if (soundCheckbox) soundCheckbox.checked = settings.sound_enabled;
  if (emailCheckbox) emailCheckbox.checked = settings.email_enabled;
  if (pushCheckbox) pushCheckbox.checked = settings.push_enabled;
}

function updateNotificationSettings() {
  const soundCheckbox = document.getElementById('sound-enabled');
  const emailCheckbox = document.getElementById('email-enabled');
  const pushCheckbox = document.getElementById('push-enabled');
  
  if (soundCheckbox) alertsData.notification_settings.sound_enabled = soundCheckbox.checked;
  if (emailCheckbox) alertsData.notification_settings.email_enabled = emailCheckbox.checked;
  if (pushCheckbox) alertsData.notification_settings.push_enabled = pushCheckbox.checked;
  
  showNotification('Notification settings updated successfully', 'success');
}

// Utility Functions
function getTimeAgo(date) {
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 1002;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    font-weight: 500;
    color: white;
    max-width: 300px;
    word-wrap: break-word;
    transform: translateX(100%);
    transition: transform 0.3s ease-out;
  `;
  
  // Set background color based on type
  switch (type) {
    case 'success':
      notification.style.background = 'var(--color-success)';
      break;
    case 'error':
      notification.style.background = 'var(--color-error)';
      break;
    case 'warning':
      notification.style.background = 'var(--color-warning)';
      break;
    default:
      notification.style.background = 'var(--color-info)';
  }
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 4000);
  
  // Play sound if enabled and it's a critical alert
  if (alertsData.notification_settings.sound_enabled && (type === 'error' || type === 'warning')) {
    console.log('🔊 Alert sound played for:', type, message);
  }
}

// Event Handlers
function refreshAlerts() {
  const button = document.getElementById('refresh-alerts');
  if (button) {
    button.disabled = true;
    button.classList.add('loading');
  }
  
  // Simulate refresh delay
  setTimeout(() => {
    renderAlertsList();
    if (button) {
      button.disabled = false;
      button.classList.remove('loading');
    }
    showNotification('Alerts refreshed successfully', 'success');
  }, 1200);
}

function openCreateAlertDialog() {
  showNotification('Opening advanced alert creator...', 'info');
  
  // Simulate opening a comprehensive alert creation dialog
  setTimeout(() => {
    const alertType = prompt('Enter alert type (price/indicator/volume):');
    if (!alertType) return;
    
    const symbol = prompt('Enter stock symbol:');
    if (!symbol) return;
    
    const condition = prompt('Enter alert condition (e.g., "above 100", "below RSI 30"):');
    
    if (alertType && symbol) {
      const newAlert = {
        id: Date.now(),
        type: alertType.toLowerCase(),
        severity: 'info',
        symbol: symbol.toUpperCase(),
        title: `Custom ${alertType} Alert`,
        message: condition 
          ? `${symbol.toUpperCase()} ${condition}` 
          : `New ${alertType} alert for ${symbol.toUpperCase()}`,
        timestamp: new Date().toISOString(),
        status: 'active',
        category: 'Custom Alert'
      };
      
      alertsData.active_alerts.unshift(newAlert);
      alertsData.alert_summary.total_active++;
      alertsData.alert_summary.todays_alerts++;
      
      renderAlertSummary();
      switchAlertCategory(currentAlertCategory);
      showNotification(`Custom alert created successfully for ${symbol.toUpperCase()}`, 'success');
    }
  }, 500);
}

function openAlertSettings() {
  showNotification('Alert settings panel opened - scroll to notification settings below', 'info');
  
  // Scroll to notification settings
  const notificationCard = document.querySelector('.notification-settings').closest('.card');
  if (notificationCard) {
    notificationCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Highlight the card briefly
    notificationCard.style.boxShadow = '0 0 0 2px var(--color-primary)';
    setTimeout(() => {
      notificationCard.style.boxShadow = '';
    }, 2000);
  }
}

function exportAlertHistory() {
  const button = document.getElementById('export-history');
  if (button) {
    button.classList.add('loading');
    button.disabled = true;
  }
  
  setTimeout(() => {
    // In a real application, this would generate and download a file
    const historyData = JSON.stringify(alertsData.alert_history, null, 2);
    console.log('Export Alert History:', historyData);
    
    // Create a downloadable file simulation
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(historyData);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `alert-history-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    
    if (button) {
      button.classList.remove('loading');
      button.disabled = false;
    }
    
    showNotification('Alert history exported successfully', 'success');
  }, 1000);
}

function filterAlertHistory() {
  const filter = document.getElementById('history-filter').value;
  showNotification(`History filtered by: ${filter}`, 'info');
  
  // In a real application, this would filter the history based on the selected timeframe
  let filteredHistory = [...alertsData.alert_history];
  const now = new Date();
  
  switch (filter) {
    case 'today':
      filteredHistory = alertsData.alert_history.filter(alert => {
        const alertDate = new Date(alert.timestamp);
        return alertDate.toDateString() === now.toDateString();
      });
      break;
    case 'week':
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredHistory = alertsData.alert_history.filter(alert => {
        return new Date(alert.timestamp) >= weekAgo;
      });
      break;
    case 'month':
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filteredHistory = alertsData.alert_history.filter(alert => {
        return new Date(alert.timestamp) >= monthAgo;
      });
      break;
  }
  
  // Re-render history with filtered data
  const historyList = document.getElementById('history-list');
  if (historyList && filteredHistory.length > 0) {
    historyList.innerHTML = filteredHistory.slice(0, 10).map(alert => {
      const timeAgo = getTimeAgo(new Date(alert.timestamp));
      
      return `
        <div class="history-item">
          <div class="history-info">
            <div class="history-symbol">${alert.symbol}</div>
            <div class="history-title">${alert.title}</div>
            <div class="history-message">${alert.message}</div>
            <div class="history-time">${timeAgo}</div>
          </div>
          <div class="history-status">${alert.action_taken || alert.status}</div>
        </div>
      `;
    }).join('');
  } else if (historyList) {
    historyList.innerHTML = `
      <div style="padding: var(--space-16); text-align: center; color: var(--color-text-secondary);">
        <p>No alerts found for the selected time period.</p>
      </div>
    `;
  }
}

// Real-time Updates
function startRealTimeUpdates() {
  // Simulate receiving new alerts every 45 seconds
  setInterval(() => {
    if (Math.random() < 0.4) { // 40% chance of new alert
      simulateNewAlert();
    }
  }, 45000);
  
  // Update timestamps every 2 minutes
  setInterval(() => {
    renderAlertsList();
    renderAlertHistory();
  }, 120000);
  
  // Update summary stats occasionally
  setInterval(() => {
    // Simulate minor changes in success rate
    const currentRate = alertsData.alert_summary.success_rate;
    const change = (Math.random() - 0.5) * 2; // ±1% change
    alertsData.alert_summary.success_rate = Math.max(75, Math.min(95, currentRate + change));
    renderAlertSummary();
  }, 300000); // Every 5 minutes
}

function simulateNewAlert() {
  const symbols = ['TCS', 'RELIANCE', 'HDFCBANK', 'INFY', 'WIPRO', 'ICICIBANK', 'SBIN', 'LT', 'ITC'];
  const types = ['price', 'indicator', 'volume', 'portfolio'];
  const severities = ['info', 'warning', 'critical'];
  const categories = ['Technical Analysis', 'Volume Analysis', 'Risk Management', 'Price Movement'];
  
  const templates = [
    'Price breakout detected',
    'Volume surge alert',
    'RSI oversold condition',
    'Moving average crossover',
    'Support level breach',
    'Resistance level test',
    'Unusual trading activity'
  ];
  
  const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
  const randomType = types[Math.floor(Math.random() * types.length)];
  const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  
  const newAlert = {
    id: Date.now(),
    type: randomType,
    severity: randomSeverity,
    symbol: randomSymbol,
    title: randomTemplate,
    message: `${randomTemplate} for ${randomSymbol} - requires attention`,
    timestamp: new Date().toISOString(),
    status: 'active',
    category: randomCategory
  };
  
  // Add to active alerts
  alertsData.active_alerts.unshift(newAlert);
  alertsData.alert_summary.total_active++;
  alertsData.alert_summary.todays_alerts++;
  
  if (randomSeverity === 'critical') {
    alertsData.alert_summary.critical++;
  }
  
  // Re-render
  renderAlertSummary();
  if (currentAlertCategory === 'all' || currentAlertCategory === randomType) {
    switchAlertCategory(currentAlertCategory);
  }
  
  // Show notification
  const notificationType = randomSeverity === 'critical' ? 'error' : randomSeverity === 'warning' ? 'warning' : 'info';
  showNotification(`New ${randomSeverity} alert: ${newAlert.title} (${randomSymbol})`, notificationType);
  
  // Add animation class
  setTimeout(() => {
    const alertElement = document.querySelector(`[data-alert-id="${newAlert.id}"]`);
    if (alertElement) {
      alertElement.classList.add('new-alert');
      
      // Auto-scroll to new alert if it's critical
      if (randomSeverity === 'critical') {
        alertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, 100);
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
  // Refresh alerts with R key
  if (e.key === 'r' || e.key === 'R') {
    if (!e.target.matches('input, textarea, select')) {
      e.preventDefault();
      refreshAlerts();
    }
  }
  
  // Create alert with C key
  if (e.key === 'c' || e.key === 'C') {
    if (!e.target.matches('input, textarea, select')) {
      e.preventDefault();
      openCreateAlertDialog();
    }
  }
  
  // Switch between tabs with number keys
  if (e.key >= '1' && e.key <= '4') {
    if (!e.target.matches('input, textarea, select')) {
      const categories = ['all', 'price', 'indicator', 'portfolio'];
      const categoryIndex = parseInt(e.key) - 1;
      if (categoryIndex < categories.length) {
        switchAlertCategory(categories[categoryIndex]);
      }
    }
  }
  
  // Quick alert creation with Q key
  if (e.key === 'q' || e.key === 'Q') {
    if (!e.target.matches('input, textarea, select')) {
      e.preventDefault();
      const quickSymbol = document.getElementById('quick-symbol');
      if (quickSymbol) {
        quickSymbol.focus();
        showNotification('Quick alert mode activated - select symbol', 'info');
      }
    }
  }
});

// Initialize on load
console.log('QuantLens Alerts Dashboard Application Loaded');

// Add some helpful console messages
console.log('🎯 Keyboard shortcuts:');
console.log('  R - Refresh alerts');
console.log('  C - Create new alert');
console.log('  Q - Focus on quick alert form');
console.log('  1-4 - Switch between alert categories');
console.log('💡 Features: Real-time updates, sound notifications, export history');