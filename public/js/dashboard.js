// Dashboard JavaScript

const API_BASE = '/api/actions';
let currentUser = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  const user = localStorage.getItem('user');
  if (!user) {
    window.location.href = '/login.html';
    return;
  }
  
  currentUser = JSON.parse(user);
  
  // Handle both 'id' and '_id' formats
  if (!currentUser._id && currentUser.id) {
    currentUser._id = currentUser.id;
  }
  
  loadUserProfile();
  loadActions();
});

// Show/hide sections
function showSection(sectionName) {
  // Hide all sections
  document.querySelectorAll('.dashboard-section').forEach(section => {
    section.style.display = 'none';
  });
  
  // Show selected section
  const sectionId = `${sectionName}-section`;
  document.getElementById(sectionId).style.display = 'block';
  
  // Reload actions if viewing data
  if (sectionName === 'view-data') {
    loadActions();
  }
}

// Load user profile
function loadUserProfile() {
  if (currentUser) {
    document.getElementById('profile-name').textContent = currentUser.name || '-';
    document.getElementById('profile-email').textContent = currentUser.email || '-';
    
    if (currentUser.createdAt) {
      const date = new Date(currentUser.createdAt);
      document.getElementById('member-since').textContent = date.toLocaleDateString();
    } else {
      document.getElementById('member-since').textContent = 'Recently joined';
    }
  }
}

// Handle add action form
const addActionForm = document.getElementById('addActionForm');
if (addActionForm) {
  addActionForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('add-message');
    const title = document.getElementById('action-title').value;
    const description = document.getElementById('action-description').value;
    const category = document.getElementById('action-category').value;
    const impact = document.getElementById('action-impact').value;
    
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-ID': currentUser._id
        },
        body: JSON.stringify({ title, description, category, impact })
      });
      
      const data = await response.json();
      
      if (data.success) {
        showMessage(messageDiv, 'Action added successfully!', 'success');
        addActionForm.reset();
        
        // Update stats
        updateStats();
      } else {
        showMessage(messageDiv, data.message || 'Failed to add action', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      showMessage(messageDiv, 'Server error. Please try again.', 'error');
    }
  });
}

// Load actions
async function loadActions() {
  try {
    const response = await fetch(`${API_BASE}?userId=${currentUser._id}`);
    const data = await response.json();
    
    if (data.success) {
      displayActions(data.data);
      updateStats(data.data);
    }
  } catch (error) {
    console.error('Error loading actions:', error);
  }
}

// Display actions
function displayActions(actions) {
  const actionsList = document.getElementById('actions-list');
  
  if (actions.length === 0) {
    actionsList.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">No actions yet. Start by adding your first sustainable action!</p>';
    return;
  }
  
  actionsList.innerHTML = actions.map(action => `
    <div class="action-card">
      <h3>${escapeHtml(action.title)}</h3>
      <span class="category">${formatCategory(action.category)}</span>
      <p class="description">${escapeHtml(action.description)}</p>
      <div class="meta">
        <span class="impact ${action.impact}">${action.impact.toUpperCase()} IMPACT</span>
        <span>${new Date(action.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  `).join('');
}

// Update statistics
function updateStats(actions = null) {
  if (!actions) {
    // If no actions provided, fetch them
    loadActions();
    return;
  }
  
  const total = actions.length;
  const completed = actions.filter(a => a.completed).length;
  
  // Calculate overall impact
  let impactScore = 0;
  actions.forEach(action => {
    if (action.impact === 'low') impactScore += 1;
    else if (action.impact === 'medium') impactScore += 2;
    else if (action.impact === 'high') impactScore += 3;
  });
  
  let impactLevel = '-';
  if (impactScore > 0) {
    if (impactScore <= 5) impactLevel = 'Beginner';
    else if (impactScore <= 15) impactLevel = 'Intermediate';
    else impactLevel = 'Expert';
  }
  
  document.getElementById('total-actions').textContent = total;
  document.getElementById('completed-actions').textContent = completed;
  document.getElementById('impact-level').textContent = impactLevel;
}

// Helper functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatCategory(category) {
  const categories = {
    'water-saving': '💧 Water Saving',
    'energy-saving': '⚡ Energy Saving',
    'waste-reduction': '♻️ Waste Reduction',
    'tree-planting': '🌳 Tree Planting',
    'recycling': '🔄 Recycling',
    'transportation': '🚲 Transportation',
    'other': '📝 Other'
  };
  return categories[category] || category;
}

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `message ${type}`;
  setTimeout(() => {
    element.className = 'message';
    element.textContent = '';
  }, 3000);
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('user');
    window.location.href = '/login.html';
  }
}
