// QuantLens AI Strategy Assistant - Chat Application

// Application Data
const conversationData = {
  "conversation": [
    {
      "id": 1,
      "type": "ai",
      "content": "Hi! I'm your QuantLens AI Strategy Assistant. 👋\n\nI'll help you convert your trading strategies into automated alerts. Just describe how you like to trade in your own words - no need to know technical indicators!",
      "timestamp": "2025-09-02T15:45:00Z",
      "status": "delivered"
    },
    {
      "id": 2,
      "type": "user",
      "content": "So basically, I like to buy when the stock price is above the 50-day moving average but still below the 200-day moving average. Also, if the RSI drops below 30, that's when I think it's oversold, so I might enter. For selling, I just exit if RSI goes above 70 or if the price closes below the 50-day average.",
      "timestamp": "2025-09-02T15:46:15Z",
      "status": "delivered"
    },
    {
      "id": 3,
      "type": "ai",
      "content": "Got it! Let me break down your strategy into specific indicators:\n\n📈 **Entry Conditions:**\n• 50-day Moving Average (MA50) – Entry when price > MA50\n• 200-day Moving Average (MA200) – Must be price < MA200\n• Relative Strength Index (RSI) – Entry when RSI < 30\n\n📉 **Exit Conditions:**\n• RSI crosses above 70\n• Price closes below MA50\n\nDo you want me to create alerts for each of these conditions?",
      "timestamp": "2025-09-02T15:46:25Z",
      "status": "delivered"
    },
    {
      "id": 4,
      "type": "user",  
      "content": "Yes, please. I want real-time alerts on all those.",
      "timestamp": "2025-09-02T15:46:45Z",
      "status": "delivered"
    },
    {
      "id": 5,
      "type": "ai",
      "content": "Perfect ✅ I'll set them up as follows:\n\n🟢 **Entry Alerts:**\n• Price crosses above MA50 and remains below MA200\n• RSI dips below 30\n\n🔴 **Exit Alerts:**\n• RSI crosses above 70\n• Price closes below MA50\n\nWould you like these alerts sent via email, mobile notification, or both?",
      "timestamp": "2025-09-02T15:46:55Z",
      "status": "delivered"
    },
    {
      "id": 6,
      "type": "user",
      "content": "Both would be great.",
      "timestamp": "2025-09-02T15:47:10Z", 
      "status": "delivered"
    },
    {
      "id": 7,
      "type": "ai",
      "content": "Done 🎉 I've created alerts for your strategy!\n\n**Active Alerts:**\n• 4 indicator conditions monitoring\n• Real-time notifications enabled\n• Email + Mobile push notifications\n\nYou'll get notified instantly whenever these conditions are met. Want to add symbols to your watchlist or describe another strategy?",
      "timestamp": "2025-09-02T15:47:20Z",
      "status": "delivered"
    }
  ],
  "strategy_examples": {
    "momentum": {
      "title": "Momentum Trading",
      "description": "I buy when price breaks above 20-day high with volume spike, sell when momentum slows",
      "breakdown": "Got it! Let me break down your momentum strategy:\n\n📈 **Entry Conditions:**\n• Price breaks above 20-day high\n• Volume spike (above average volume)\n• Momentum confirmation\n\n📉 **Exit Conditions:**\n• Momentum oscillator shows slowdown\n• Volume decreases significantly\n\nDo you want me to create alerts for each of these conditions?"
    },
    "mean-reversion": {
      "title": "Mean Reversion", 
      "description": "I buy when stock falls 10% from 50-day average, sell when it returns to average",
      "breakdown": "Perfect! Let me break down your mean reversion strategy:\n\n📈 **Entry Conditions:**\n• Stock price falls 10% below 50-day moving average\n• Support level confirmation\n• Oversold indicators\n\n📉 **Exit Conditions:**\n• Price returns to 50-day moving average\n• Take profit at mean reversion\n\nDo you want me to create alerts for each of these conditions?"
    },
    "rsi": {
      "title": "RSI Strategy",
      "description": "So basically, I like to buy when the stock price is above the 50-day moving average but still below the 200-day moving average. Also, if the RSI drops below 30, that's when I think it's oversold, so I might enter. For selling, I just exit if RSI goes above 70 or if the price closes below the 50-day average.",
      "breakdown": "Got it! Let me break down your strategy into specific indicators:\n\n📈 **Entry Conditions:**\n• 50-day Moving Average (MA50) – Entry when price > MA50\n• 200-day Moving Average (MA200) – Must be price < MA200\n• Relative Strength Index (RSI) – Entry when RSI < 30\n\n📉 **Exit Conditions:**\n• RSI crosses above 70\n• Price closes below MA50\n\nDo you want me to create alerts for each of these conditions?"
    }
  }
};

// Application State
let messages = [];
let conversationStep = 0;
let isTyping = false;
let currentQuickReplies = [];
let isConversationStarted = false;

// DOM Elements
let chatInput, sendBtn, messagesList, typingIndicator, quickRepliesContainer, welcomeMessage;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  console.log('Initializing QuantLens AI Chat Assistant...');
  
  // Get DOM elements
  chatInput = document.getElementById('chat-input');
  sendBtn = document.getElementById('send-btn');
  messagesList = document.getElementById('messages-list');
  typingIndicator = document.getElementById('typing-indicator');
  quickRepliesContainer = document.getElementById('quick-replies');
  welcomeMessage = document.querySelector('.welcome-message');
  
  // Setup event listeners
  setupEventListeners();
  
  // Start the conversation after a delay
  setTimeout(() => {
    if (!isConversationStarted) {
      displayMessage(conversationData.conversation[0]);
      conversationStep = 1;
      isConversationStarted = true;
    }
  }, 1000);
  
  console.log('Chat application initialized successfully');
}

function setupEventListeners() {
  // Send button click
  if (sendBtn) {
    sendBtn.addEventListener('click', handleSendMessage);
  }
  
  // Chat input events
  if (chatInput) {
    chatInput.addEventListener('keydown', handleInputKeydown);
    chatInput.addEventListener('input', handleInputChange);
  }
  
  // Example strategy buttons
  document.querySelectorAll('.example-btn').forEach(btn => {
    btn.addEventListener('click', handleExampleStrategy);
  });
  
  // Clear chat button
  const clearBtn = document.getElementById('clear-chat');
  if (clearBtn) {
    clearBtn.addEventListener('click', handleClearChat);
  }
  
  // Export chat button
  const exportBtn = document.getElementById('export-chat');
  if (exportBtn) {
    exportBtn.addEventListener('click', handleExportChat);
  }
  
  // Modal handlers
  setupModalHandlers();
}

function setupModalHandlers() {
  const successModal = document.getElementById('success-modal');
  const successModalClose = document.getElementById('success-modal-close');
  const modalBackdrop = successModal?.querySelector('.modal-backdrop');
  
  if (successModalClose) {
    successModalClose.addEventListener('click', () => {
      successModal.classList.add('hidden');
    });
  }
  
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', () => {
      successModal.classList.add('hidden');
    });
  }
  
  // New strategy and add symbols buttons
  const newStrategyBtn = document.getElementById('new-strategy');
  const addSymbolsBtn = document.getElementById('add-symbols');
  
  if (newStrategyBtn) {
    newStrategyBtn.addEventListener('click', () => {
      successModal.classList.add('hidden');
      handleClearChat();
    });
  }
  
  if (addSymbolsBtn) {
    addSymbolsBtn.addEventListener('click', () => {
      successModal.classList.add('hidden');
      const symbolMessage = {
        type: 'ai',
        content: "Great! Let's add some symbols to your watchlist. Which stocks or ETFs would you like to monitor with your new strategy?\n\nYou can add symbols like: AAPL, TSLA, SPY, QQQ, etc.",
        timestamp: new Date().toISOString()
      };
      displayMessage(symbolMessage);
      showQuickReplies([
        { text: 'AAPL, TSLA, MSFT', action: 'add_popular_stocks' },
        { text: 'SPY, QQQ, IWM', action: 'add_etfs' },
        { text: 'Let me type symbols', action: 'manual_symbols' }
      ]);
    });
  }
}

function handleInputKeydown(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    handleSendMessage();
  }
}

function handleInputChange() {
  // Auto-resize textarea
  if (chatInput) {
    chatInput.style.height = 'auto';
    chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    
    // Update send button state
    const hasContent = chatInput.value.trim().length > 0;
    sendBtn.disabled = !hasContent || isTyping;
  }
}

function handleSendMessage() {
  const message = chatInput.value.trim();
  if (!message || isTyping) return;
  
  // Hide welcome message if it's still visible
  if (welcomeMessage && welcomeMessage.style.display !== 'none') {
    welcomeMessage.style.display = 'none';
  }
  
  // Clear input
  chatInput.value = '';
  handleInputChange();
  
  // Display user message
  displayUserMessage(message);
  
  // Process the message and generate AI response
  setTimeout(() => {
    processUserMessage(message);
  }, 800);
}

function handleExampleStrategy(event) {
  const exampleType = event.target.getAttribute('data-example');
  const example = conversationData.strategy_examples[exampleType];
  
  if (example) {
    // Hide welcome message
    if (welcomeMessage) {
      welcomeMessage.style.display = 'none';
    }
    
    // Display user message with example
    displayUserMessage(example.description);
    
    // Set conversation step to handle strategy breakdown
    conversationStep = 1;
    
    // Process with specific breakdown
    setTimeout(() => {
      processStrategyExample(example);
    }, 1200);
  }
}

function processStrategyExample(example) {
  showTypingIndicator();
  
  setTimeout(() => {
    hideTypingIndicator();
    
    const strategyMessage = {
      type: 'ai',
      content: example.breakdown,
      timestamp: new Date().toISOString()
    };
    
    displayMessage(strategyMessage);
    conversationStep = 2;
    
    // Show confirmation quick replies
    setTimeout(() => {
      showQuickReplies([
        { text: 'Yes, please', action: 'confirm_alerts' },
        { text: 'No, let me modify', action: 'modify_strategy' }
      ]);
    }, 1000);
  }, 2500);
}

function displayUserMessage(content) {
  const message = {
    type: 'user',
    content: content,
    timestamp: new Date().toISOString()
  };
  
  displayMessage(message);
  messages.push(message);
}

function displayMessage(messageData) {
  const messageElement = createMessageElement(messageData);
  messagesList.appendChild(messageElement);
  messages.push(messageData);
  scrollToBottom();
}

function createMessageElement(messageData) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${messageData.type}-message`;
  
  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'message-avatar';
  
  if (messageData.type === 'ai') {
    avatarDiv.innerHTML = '<div class="ai-avatar">🤖</div>';
  } else {
    avatarDiv.innerHTML = '<div class="user-avatar">👤</div>';
  }
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'message-bubble';
  bubbleDiv.innerHTML = formatMessageContent(messageData.content);
  
  const timestampDiv = document.createElement('div');
  timestampDiv.className = 'message-timestamp';
  timestampDiv.textContent = formatTimestamp(messageData.timestamp);
  
  contentDiv.appendChild(bubbleDiv);
  contentDiv.appendChild(timestampDiv);
  
  messageDiv.appendChild(avatarDiv);
  messageDiv.appendChild(contentDiv);
  
  return messageDiv;
}

function formatMessageContent(content) {
  // Convert markdown-like formatting to HTML
  return content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/•\s/g, '• ')
    .replace(/\n/g, '<br>')
    .replace(/📈\s\*\*(.*?)\*\*/g, '📈 <strong>$1</strong>')
    .replace(/📉\s\*\*(.*?)\*\*/g, '📉 <strong>$1</strong>')
    .replace(/🟢\s\*\*(.*?)\*\*/g, '🟢 <strong>$1</strong>')
    .replace(/🔴\s\*\*(.*?)\*\*/g, '🔴 <strong>$1</strong>');
}

function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
}

function processUserMessage(message) {
  hideQuickReplies();
  
  const lowerMessage = message.toLowerCase();
  
  // Handle different conversation steps
  if (conversationStep === 1) {
    // User described their strategy - show AI breakdown
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      displayMessage({
        type: 'ai',
        content: conversationData.conversation[2].content,
        timestamp: new Date().toISOString()
      });
      conversationStep = 2;
      
      // Show confirmation quick replies
      setTimeout(() => {
        showQuickReplies([
          { text: 'Yes, please', action: 'confirm_alerts' },
          { text: 'No, let me modify', action: 'modify_strategy' }
        ]);
      }, 1000);
    }, 2000);
  } 
  else if (conversationStep === 2 && (lowerMessage.includes('yes') || lowerMessage.includes('please'))) {
    // User confirmed alerts
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      displayMessage({
        type: 'ai',
        content: conversationData.conversation[4].content,
        timestamp: new Date().toISOString()
      });
      conversationStep = 3;
      
      // Show notification preference quick replies
      setTimeout(() => {
        showQuickReplies([
          { text: 'Both (Email + Mobile)', action: 'select_both_notifications' },
          { text: 'Email only', action: 'select_email_notifications' },
          { text: 'Mobile only', action: 'select_mobile_notifications' }
        ]);
      }, 1000);
    }, 1800);
  } 
  else if (conversationStep === 3 && lowerMessage.includes('both')) {
    // User selected both notifications
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      displayMessage({
        type: 'ai',
        content: conversationData.conversation[6].content,
        timestamp: new Date().toISOString()
      });
      conversationStep = 4;
      
      // Show final quick replies
      setTimeout(() => {
        showQuickReplies([
          { text: 'Add symbols to watchlist', action: 'add_watchlist_symbols' },
          { text: 'Create new strategy', action: 'start_new_strategy' }
        ]);
        
        // Show success modal
        setTimeout(() => {
          showSuccessModal();
        }, 2000);
      }, 1000);
    }, 1800);
  }
  else if (lowerMessage.includes('modify') || lowerMessage.includes('change')) {
    // Handle modification request
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      const response = {
        type: 'ai',
        content: "No problem! Please describe what you'd like to modify about your strategy, or tell me about a completely different approach you'd prefer.",
        timestamp: new Date().toISOString()
      };
      displayMessage(response);
      conversationStep = 1; // Reset to strategy description phase
    }, 1500);
  }
  else {
    // Generic helpful AI response
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      const responses = [
        "I understand. Could you provide more details about your trading approach?",
        "That's interesting! Can you tell me more about when you typically enter and exit trades?",
        "Thanks for that information. What indicators or signals do you usually look for?",
        "Great! Please describe your strategy in more detail so I can break it down into specific alerts."
      ];
      
      const response = {
        type: 'ai',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString()
      };
      
      displayMessage(response);
    }, 1500);
  }
}

function showTypingIndicator() {
  isTyping = true;
  typingIndicator.classList.remove('hidden');
  if (sendBtn) sendBtn.disabled = true;
  scrollToBottom();
}

function hideTypingIndicator() {
  isTyping = false;
  typingIndicator.classList.add('hidden');
  if (sendBtn && chatInput) {
    sendBtn.disabled = chatInput.value.trim().length === 0;
  }
}

function showQuickReplies(replies) {
  currentQuickReplies = replies;
  const container = quickRepliesContainer.querySelector('.quick-replies-container');
  
  container.innerHTML = replies.map(reply => 
    `<button class="quick-reply-btn" data-action="${reply.action}">${reply.text}</button>`
  ).join('');
  
  // Add event listeners to quick reply buttons
  container.querySelectorAll('.quick-reply-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const replyText = this.textContent;
      handleQuickReply(replyText);
    });
  });
  
  quickRepliesContainer.classList.remove('hidden');
}

function hideQuickReplies() {
  if (quickRepliesContainer) {
    quickRepliesContainer.classList.add('hidden');
  }
  currentQuickReplies = [];
}

function handleQuickReply(replyText) {
  // Hide quick replies first
  hideQuickReplies();
  
  // Display user message
  displayUserMessage(replyText);
  
  // Process the quick reply
  setTimeout(() => {
    processUserMessage(replyText);
  }, 600);
}

function showSuccessModal() {
  const modal = document.getElementById('success-modal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function scrollToBottom() {
  const chatContainer = document.getElementById('chat-container');
  if (chatContainer) {
    setTimeout(() => {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 100);
  }
}

function handleClearChat() {
  if (messages.length > 0 && !confirm('Are you sure you want to clear the chat history?')) {
    return;
  }
  
  // Reset state
  messages = [];
  conversationStep = 0;
  isConversationStarted = false;
  
  // Clear UI
  if (messagesList) {
    messagesList.innerHTML = '';
  }
  
  hideQuickReplies();
  hideTypingIndicator();
  
  // Show welcome message again
  if (welcomeMessage) {
    welcomeMessage.style.display = 'block';
  }
  
  // Reset input
  if (chatInput) {
    chatInput.value = '';
    handleInputChange();
  }
  
  // Close any open modals
  const successModal = document.getElementById('success-modal');
  if (successModal) {
    successModal.classList.add('hidden');
  }
  
  // Restart conversation
  setTimeout(() => {
    if (!isConversationStarted) {
      displayMessage(conversationData.conversation[0]);
      conversationStep = 1;
      isConversationStarted = true;
    }
  }, 1000);
  
  console.log('Chat cleared successfully');
}

function handleExportChat() {
  if (messages.length === 0) {
    alert('No messages to export');
    return;
  }
  
  const exportData = {
    timestamp: new Date().toISOString(),
    messages: messages,
    conversation_step: conversationStep,
    app: 'QuantLens AI Strategy Assistant'
  };
  
  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = `quantlens-chat-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  console.log('Chat exported successfully');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
  // Ctrl/Cmd + K to clear chat
  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault();
    handleClearChat();
  }
  
  // Ctrl/Cmd + E to export chat
  if ((event.ctrlKey || event.metaKey) && event.key === 'e') {
    event.preventDefault();
    handleExportChat();
  }
  
  // Escape to close modals and hide quick replies
  if (event.key === 'Escape') {
    const successModal = document.getElementById('success-modal');
    if (successModal && !successModal.classList.contains('hidden')) {
      successModal.classList.add('hidden');
    }
    hideQuickReplies();
  }
});

// Focus chat input when page loads
window.addEventListener('load', function() {
  if (chatInput) {
    setTimeout(() => {
      chatInput.focus();
    }, 1500);
  }
});

console.log('QuantLens AI Chat Assistant loaded successfully');