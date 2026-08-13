console.log("PetCare Pro 2026 Loaded 🚀");

// ==================== PUZZLE GAME ====================
const petEmojis = ['🐶', '🐱', '🐰', '🐹', '🐾', '🦴', '🎾', '🧸'];
let puzzleCards = [];
let flippedCards = [];
let matchedPairs = 0;
let moveCount = 0;
let gameActive = false;
let bestScore = localStorage.getItem('puzzleBestScore') || '∞';

// Initialize puzzle game
function initPuzzleGame() {
  console.log('Game initialization started...');
  
  const grid = document.getElementById('puzzleGrid');
  if (!grid) {
    console.error('Puzzle grid not found!');
    return;
  }
  
  grid.innerHTML = '';
  
  // Create pairs (double the emojis)
  puzzleCards = [...petEmojis, ...petEmojis].sort(() => Math.random() - 0.5);
  console.log('Puzzle cards created:', puzzleCards);
  
  // Create tiles
  puzzleCards.forEach((emoji, index) => {
    const tile = document.createElement('div');
    tile.className = 'puzzle-tile';
    tile.dataset.index = index;
    tile.dataset.emoji = emoji;
    tile.innerHTML = `<div class="puzzle-tile-inner">?</div>`;
    tile.style.cursor = 'pointer';
    
    tile.addEventListener('click', function() {
      flipTile(this);
    });
    
    grid.appendChild(tile);
  });
  
  flippedCards = [];
  matchedPairs = 0;
  moveCount = 0;
  gameActive = true;
  updatePuzzleStats();
  document.getElementById('puzzleGameStatus').textContent = 'Game started! Good luck! 🍀';
  console.log('Game initialized with', puzzleCards.length, 'tiles');
}

window.initPuzzleGame = initPuzzleGame;

// Flip tile
function flipTile(tile) {
  if (!gameActive) {
    console.log('Game not active');
    return;
  }
  
  if (tile.classList.contains('matched') || flippedCards.includes(tile)) {
    return;
  }
  
  tile.classList.add('flipped');
  tile.querySelector('.puzzle-tile-inner').textContent = tile.dataset.emoji;
  flippedCards.push(tile);
  
  console.log('Tile flipped, flipped cards:', flippedCards.length);
  
  if (flippedCards.length === 2) {
    moveCount++;
    checkMatch();
  }
}

// Check if tiles match
function checkMatch() {
  const [tile1, tile2] = flippedCards;
  const match = tile1.dataset.emoji === tile2.dataset.emoji;
  
  console.log('Checking match:', tile1.dataset.emoji, 'vs', tile2.dataset.emoji, 'Match:', match);
  
  if (match) {
    tile1.classList.add('matched');
    tile2.classList.add('matched');
    matchedPairs++;
    flippedCards = [];
    updatePuzzleStats();
    
    if (matchedPairs === petEmojis.length) {
      endPuzzleGame();
    }
  } else {
    setTimeout(() => {
      tile1.classList.remove('flipped');
      tile2.classList.remove('flipped');
      tile1.querySelector('.puzzle-tile-inner').textContent = '?';
      tile2.querySelector('.puzzle-tile-inner').textContent = '?';
      flippedCards = [];
      updatePuzzleStats();
    }, 800);
  }
}

// Update stats display
function updatePuzzleStats() {
  const pairsElement = document.getElementById('pairsMatched');
  const moveElement = document.getElementById('moveCounter');
  const scoreElement = document.getElementById('bestScore');
  
  if (pairsElement) pairsElement.textContent = `${matchedPairs}/${petEmojis.length}`;
  if (moveElement) moveElement.textContent = moveCount;
  if (scoreElement) scoreElement.textContent = bestScore;
}

// End game
function endPuzzleGame() {
  gameActive = false;
  
  // Update best score
  if (bestScore === '∞' || moveCount < parseInt(bestScore)) {
    bestScore = moveCount;
    localStorage.setItem('puzzleBestScore', moveCount);
  }
  
  document.getElementById('puzzleGameStatus').textContent = `🎉 Completed in ${moveCount} moves! Best: ${bestScore}`;
  updatePuzzleStats();
  console.log('Game completed! Moves:', moveCount, 'Best:', bestScore);
}

// Set difficulty
function setPuzzleDifficulty(level) {
  document.querySelectorAll('.puzzle-difficulty button').forEach(btn => btn.classList.remove('active'));
  if (event && event.target) {
    event.target.classList.add('active');
  }
}

window.setPuzzleDifficulty = setPuzzleDifficulty;

// ==================== ACCORDION TOGGLE ====================
function toggleAccordion(element) {
  element.classList.toggle('active');
}

// ==================== CHAT SYSTEM ====================
let chatOpen = false;
let chatHistory = [];

function toggleChat() {
  chatOpen = !chatOpen;
  const chatbox = document.getElementById('chatbox');
  if (chatbox) {
    chatbox.classList.toggle('open', chatOpen);
    if (chatOpen && !chatHistory.length) {
      loadChatHistory();
      addMsg('السلام علیکم! 🐾 Kya main aapki madad kar sakta hoon?', 'bot');
    }
  }
}

function addMsg(text, who) {
  const msgs = document.getElementById('chatMsgs');
  if (!msgs) return;
  
  const d = document.createElement('div');
  d.className = `msg ${who}`;
  d.innerHTML = text;
  
  if (who === 'bot') {
    const reactions = document.createElement('div');
    reactions.className = 'msg-reactions';
    reactions.innerHTML = '<span onclick="reactMsg(this, \'👍\')" title="Helpful">👍</span><span onclick="reactMsg(this, \'❤\')" title="Loved it">❤</span><span onclick="reactMsg(this, \'🤔\')" title="Confused">🤔</span>';
    d.appendChild(reactions);
  }
  
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  
  chatHistory.push({ text, who, time: new Date().toLocaleTimeString() });
  saveChatHistory();
  
  return d;
}

function reactMsg(el, emoji) {
  el.style.opacity = '1';
  el.textContent = emoji;
  el.style.pointerEvents = 'none';
}

function showTyping() {
  const d = document.createElement('div');
  d.className = 'msg bot';
  d.id = 'td';
  d.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  document.getElementById('chatMsgs').appendChild(d);
  document.getElementById('chatMsgs').scrollTop = document.getElementById('chatMsgs').scrollHeight;
  return d;
}

function sendChat() {
  const inp = document.getElementById('chatInput');
  const t = inp.value.trim();
  if (!t) return;
  
  addMsg(t, 'user');
  inp.value = '';
  
  const typingMsg = showTyping();
  setTimeout(() => {
    if (typingMsg) typingMsg.remove();
    
    const responses = [
      '✅ Shukriya! Main aapki request handle kar dunga.',
      '🐾 Kya aap appointment book karna chahte ho?',
      '📞 Emergency ke liye +92-300-738-2273 par call karain.',
      '💪 Hum aapki pet ki best care dengy!',
      '🏥 24/7 medical support available hai!'
    ];
    
    addMsg(responses[Math.floor(Math.random() * responses.length)], 'bot');
  }, 1000);
}

function sendSugg(btn) {
  const text = btn.textContent.trim();
  addMsg(text, 'user');
  
  const typingMsg = showTyping();
  const responses = {
    '📅 Book appointment': 'Appointment booking ke liye form bhare ya 📞 +92-300-738-2273 call karain!',
    '✂ Grooming prices': 'Grooming prices: Basic (Rs.1500), Premium (Rs.2500), Deluxe (Rs.3500)',
    '🚨 Emergency care': '🚨 Emergency 24/7 available! Call +92-300-738-2273 now!',
    '🕐 Opening hours': 'Mon-Fri: 9 AM - 8 PM, Sat-Sun: 10 AM - 6 PM, Emergencies 24/7!'
  };
  
  setTimeout(() => {
    if (typingMsg) typingMsg.remove();
    addMsg(responses[text] || 'Aapke question ka jawab dena mera honor hai! 🐾', 'bot');
  }, 800);
}

function saveChatHistory() {
  localStorage.setItem('petcareChatHistory', JSON.stringify(chatHistory));
}

function loadChatHistory() {
  chatHistory = JSON.parse(localStorage.getItem('petcareChatHistory') || '[]');
  const msgs = document.getElementById('chatMsgs');
  if (msgs && chatHistory.length > 0) {
    chatHistory.slice(-5).forEach(m => {
      const d = document.createElement('div');
      d.className = `msg ${m.who}`;
      d.textContent = m.text;
      msgs.appendChild(d);
    });
  }
}

function rateChatSession(rating) {
  const ratings = ['😞 Not helpful', '😐 Okay', '😊 Good', '😄 Great', '🥰 Excellent'];
  addMsg(`${ratings[rating - 1]}`, 'user');
  addMsg(`Shukriya! 🙏 Teri feedback humari madad karti hai. Agle waqt aur behtar service denge! 💪`, 'bot');
  const chatRating = document.getElementById('chatRating');
  if (chatRating) chatRating.style.display = 'none';
}

function exportChatHistory() {
  if (chatHistory.length === 0) {
    alert('Chat history khali hai!');
    return;
  }
  const txt = chatHistory.map(m => `[${m.time}] ${m.who === 'user' ? 'You' : 'Bot'}: ${m.text}`).join('\n\n');
  const blob = new Blob([txt], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `PetCare-Chat-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// ==================== AUTH MODAL ====================
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  
  if (tab === 'login') {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.classList.add('active');
    const loginTab = document.getElementById('loginTab');
    if (loginTab) loginTab.classList.add('active');
  } else {
    const signupForm = document.getElementById('signupForm');
    if (signupForm) signupForm.classList.add('active');
    const signupTab = document.getElementById('signupTab');
    if (signupTab) signupTab.classList.add('active');
  }
}

function closeAuthModal() {
  const authModalOverlay = document.getElementById('authModalOverlay');
  if (authModalOverlay) authModalOverlay.classList.remove('open');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  alert('✅ Login successful! Welcome back!');
  closeAuthModal();
}

function handleSignup(e) {
  e.preventDefault();
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  alert('✅ Account created successfully!');
  closeAuthModal();
}

function handleForgotPassword() {
  const email = prompt('Enter your email address:');
  if (email) {
    alert('✅ Password reset link sent to ' + email);
  }
}

function loginWithGoogle() {
  alert('🔵 Google login - coming soon!');
}

function signupWithGoogle() {
  alert('🔵 Google signup - coming soon!');
}

// ==================== HEALTH TRACKER ====================
let healthTrackerData = {
  vaccination: [],
  weight: [],
  medicine: [],
  visits: [],
  nutrition: [],
  reports: []
};

function loadHealthTrackerData() {
  const saved = localStorage.getItem('healthTrackerData');
  if (saved) {
    healthTrackerData = JSON.parse(saved);
  }
}

function saveHealthTrackerData() {
  localStorage.setItem('healthTrackerData', JSON.stringify(healthTrackerData));
}

function openHealthTracker(type, icon, title) {
  loadHealthTrackerData();
  
  const modal = document.createElement('div');
  modal.className = 'health-tracker-modal active';
  modal.id = 'healthTrackerModal';
  modal.onclick = (e) => {
    if (e.target === modal) modal.remove();
  };
  
  let inputLabel = 'Entry';
  let placeholder = 'Add new ' + type + '...';
  
  if (type === 'vaccination') {
    inputLabel = 'Vaccine Name';
    placeholder = 'e.g., Rabies, DHPP...';
  } else if (type === 'weight') {
    inputLabel = 'Weight (kg)';
    placeholder = 'e.g., 32.5';
  } else if (type === 'medicine') {
    inputLabel = 'Medicine Name';
    placeholder = 'e.g., Amoxicillin...';
  } else if (type === 'nutrition') {
    inputLabel = 'Diet Plan';
    placeholder = 'e.g., High-protein, Low-fat...';
  }
  
  const entries = healthTrackerData[type] || [];
  
  modal.innerHTML = `
    <div class="health-tracker-popup">
      <button class="tracker-popup-close" onclick="document.getElementById('healthTrackerModal').remove()">×</button>
      <div class="tracker-popup-title">${icon} ${title}</div>
      <input type="text" class="tracker-popup-input" id="trackerInput" placeholder="${placeholder}">
      <button class="tracker-popup-btn" onclick="addTrackerEntry('${type}')">+ Add Entry</button>
      <div class="tracker-list">
        ${entries.map((entry, idx) => `
          <div class="tracker-list-item">
            <span>${entry.value} ${entry.date ? '• ' + entry.date : ''}</span>
            <button class="delete-btn" onclick="deleteTrackerEntry('${type}', ${idx})">🗑️</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.getElementById('trackerInput').focus();
  document.getElementById('trackerInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTrackerEntry(type);
  });
}

function addTrackerEntry(type) {
  const input = document.getElementById('trackerInput');
  const value = input.value.trim();
  
  if (!value) {
    alert('Please enter a value');
    return;
  }
  
  if (!healthTrackerData[type]) {
    healthTrackerData[type] = [];
  }
  
  healthTrackerData[type].push({
    value: value,
    date: new Date().toLocaleDateString('en-PK')
  });
  
  saveHealthTrackerData();
  input.value = '';
  
  // Refresh the modal
  const modal = document.getElementById('healthTrackerModal');
  const title = modal.querySelector('.tracker-popup-title').textContent;
  const [icon, ...titleParts] = title.split(' ');
  modal.remove();
  
  // Reopen with updated data
  const trackerType = Object.keys(healthTrackerData).find(key => 
    healthTrackerData[key].includes(healthTrackerData[type][healthTrackerData[type].length - 1])
  );
  openHealthTracker(type, icon, titleParts.join(' '));
}

function deleteTrackerEntry(type, index) {
  if (confirm('Delete this entry?')) {
    healthTrackerData[type].splice(index, 1);
    saveHealthTrackerData();
    
    const modal = document.getElementById('healthTrackerModal');
    if (modal) {
      const title = modal.querySelector('.tracker-popup-title').textContent;
      const [icon, ...titleParts] = title.split(' ');
      modal.remove();
      openHealthTracker(type, icon, titleParts.join(' '));
    }
  }
}

// Make functions globally accessible
window.openHealthTracker = openHealthTracker;
window.addTrackerEntry = addTrackerEntry;
window.deleteTrackerEntry = deleteTrackerEntry;

// ==================== NEWSLETTER SUBSCRIPTION ====================
function subscribeNewsletter(email = null) {
  const emailInput = email || document.getElementById('newsletter-email')?.value || document.getElementById('newsletter-email-accordion')?.value;
  if (!emailInput) {
    alert('Please enter your email address');
    return;
  }
  localStorage.setItem('newsletter-' + emailInput, 'subscribed');
  alert('✅ Welcome to PetCare Pro Newsletter! Check your email for confirmation.');
  if (document.getElementById('newsletter-email')) document.getElementById('newsletter-email').value = '';
  if (document.getElementById('newsletter-email-accordion')) document.getElementById('newsletter-email-accordion').value = '';
}

// Emergency button
function callEmergency() {
  const phone = '+92300000000';
  window.location.href = `tel:${phone}`;
  alert('📞 Calling emergency vet service...');
}

// WhatsApp button
function openWhatsApp() {
  const message = 'Hi PetCare Pro, I need emergency pet care assistance!';
  const phone = '92000000000';
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// Review rating
let selectedRating = 0;
function setRating(rating) {
  selectedRating = rating;
  const stars = document.querySelectorAll('.star-btn');
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add('active');
    } else {
      star.classList.remove('active');
    }
  });
}

// Submit review
function submitReview() {
  const reviewText = document.getElementById('review-text').value;
  if (!selectedRating || !reviewText) {
    alert('Please select a rating and write a review');
    return;
  }
  
  const reviews = JSON.parse(localStorage.getItem('petcareReviews') || '[]');
  reviews.push({
    rating: selectedRating,
    text: reviewText,
    date: new Date().toLocaleDateString()
  });
  localStorage.setItem('petcareReviews', JSON.stringify(reviews));
  
  alert('✅ Thank you for your review!');
  document.getElementById('review-text').value = '';
  selectedRating = 0;
  document.querySelectorAll('.star-btn').forEach(star => star.classList.remove('active'));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing puzzle stats...');
  updatePuzzleStats();
  loadChatHistory();
  loadHealthTrackerData();
  
  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior: 'smooth'});
      }
    });
  });
});
