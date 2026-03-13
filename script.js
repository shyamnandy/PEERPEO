// PeerPro Learning Feed JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

function initializeApp() {
    // Set up event listeners
    setupEventListeners();
    
    // Initialize components
    initializeSearch();
    initializeFilters();
    initializePosts();
}

function setupEventListeners() {
    // Create Post Button
    const createPostBtn = document.querySelector('.create-post-btn');
    if (createPostBtn) {
        createPostBtn.addEventListener('click', handleCreatePost);
    }

    // Search Input
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keypress', handleSearchKeypress);
    }

    // Skill Filter Tags
    const skillTags = document.querySelectorAll('.skill-tag:not(.small)');
    skillTags.forEach(tag => {
        tag.addEventListener('click', handleSkillFilter);
    });

    // Post Action Buttons
    const acceptButtons = document.querySelectorAll('.action-btn.primary');
    acceptButtons.forEach(btn => {
        btn.addEventListener('click', handleAcceptMentor);
    });

    const declineButtons = document.querySelectorAll('.action-btn.secondary:last-child');
    declineButtons.forEach(btn => {
        btn.addEventListener('click', handleDecline);
    });

    const openButtons = document.querySelectorAll('.action-btn.secondary:first-child');
    openButtons.forEach(btn => {
        btn.addEventListener('click', handleOpenPost);
    });

    // Navigation Items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', handleNavigation);
    });
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        // Add search suggestions or autocomplete here if needed
        console.log('Search initialized');
    }
}

function handleSearch(event) {
    const query = event.target.value.toLowerCase();
    const posts = document.querySelectorAll('.post-card');
    
    posts.forEach(post => {
        const content = post.textContent.toLowerCase();
        if (content.includes(query) || query === '') {
            post.style.display = 'block';
            post.style.animation = 'slideIn 0.3s ease-out';
        } else {
            post.style.display = 'none';
        }
    });
}

function handleSearchKeypress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        // Perform search action
        console.log('Search performed:', event.target.value);
    }
}

// Filter Functionality
function initializeFilters() {
    console.log('Filters initialized');
}

function handleSkillFilter(event) {
    const tag = event.target;
    
    // Toggle active state
    document.querySelectorAll('.skill-tag:not(.small)').forEach(t => t.classList.remove('active'));
    tag.classList.add('active');
    
    // Filter posts based on selected skill
    filterPostsBySkill(tag.textContent.trim());
}

function filterPostsBySkill(skill) {
    const posts = document.querySelectorAll('.post-card');
    
    posts.forEach(post => {
        const postSkills = Array.from(post.querySelectorAll('.skill-tag.small'))
            .map(tag => tag.textContent.trim());
        
        if (skill === 'React' || postSkills.includes(skill)) {
            post.style.display = 'block';
            post.style.animation = 'slideIn 0.3s ease-out';
        } else {
            post.style.display = 'none';
        }
    });
}

// Post Functionality
function initializePosts() {
    // Add any post-specific initialization
    console.log('Posts initialized');
}

function handleCreatePost() {
    // Navigate to feed page if not already there, then open modal
    if (window.location.pathname !== '/index.html' && window.location.pathname !== '/' && !window.location.pathname.endsWith('index.html')) {
        window.location.href = 'index.html';
    } else {
        // Open create post modal
        if (typeof openCreatePostModal === 'function') {
            openCreatePostModal();
        } else {
            showNotification('Create Post feature loading...', 'info');
        }
        console.log('Create post clicked');
    }
}

function handleAcceptMentor(event) {
    const post = event.target.closest('.post-card');
    const userName = getUserNameFromPost(post);
    
    // Check if this is a challenge post
    const isChallenge = post.classList.contains('challenge-post') || 
                       post.querySelector('.challenge-indicator') || 
                       post.querySelector('.reward-amount');
    
    if (isChallenge) {
        // Handle challenge acceptance
        handleChallengeAccept(event, post);
        return;
    }
    
    // Handle regular user mentoring - redirect to user session
    showNotification(`Redirecting to ${userName}'s session...`, 'success');
    
    // Add brief animation before redirect
    post.style.transform = 'scale(0.98)';
    post.style.opacity = '0.7';
    
    setTimeout(() => {
        redirectToUserSession(post, userName, 'accept');
    }, 500);
    
    console.log('Accept mentor clicked for:', userName);
}

function handleDecline(event) {
    const post = event.target.closest('.post-card');
    const userName = getUserNameFromPost(post);
    
    // Check if this is a challenge post
    const isChallenge = post.classList.contains('challenge-post') || 
                       post.querySelector('.challenge-indicator') || 
                       post.querySelector('.reward-amount');
    
    if (isChallenge) {
        // Handle challenge decline
        handleChallengeDecline(event, post);
        return;
    }
    
    // Add decline animation for regular posts
    post.style.transform = 'translateX(-10px)';
    post.style.opacity = '0.5';
    
    setTimeout(() => {
        post.style.transform = 'translateX(0)';
        post.style.opacity = '1';
        showNotification(`Declined mentoring ${userName}`, 'info');
    }, 200);
    
    console.log('Decline clicked for:', userName);
}

function handleOpenPost(event) {
    const post = event.target.closest('.post-card');
    const userName = getUserNameFromPost(post);
    
    // Check if this is a challenge post
    const isChallenge = post.classList.contains('challenge-post') || 
                       post.querySelector('.challenge-indicator') || 
                       post.querySelector('.reward-amount');
    
    if (isChallenge) {
        // Handle challenge open - redirect to challenge session
        const challengeTitle = post.querySelector('.post-content h3')?.textContent || 'Challenge';
        const challengeId = post.dataset.challengeId || generateChallengeId(challengeTitle);
        window.location.href = `challenge-session.html?id=${challengeId}`;
        return;
    }
    
    // Handle regular user post - redirect to user session
    redirectToUserSession(post, userName, 'open');
}

// Navigation Functionality
function handleNavigation(event) {
    event.preventDefault();
    
    const navItem = event.currentTarget;
    const text = navItem.querySelector('span')?.textContent || navItem.textContent.trim();
    
    // Remove active state from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active state to clicked item
    navItem.classList.add('active');
    
    // Handle navigation
    switch(text) {
        case 'Feed':
            if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
                window.location.href = 'index.html';
            } else {
                showNotification('You are already on the Feed page', 'info');
            }
            break;
        case 'Create Post':
            handleCreatePost();
            break;
        case 'Profile':
            window.location.href = 'profile.html';
            break;
        case 'Leaderboard':
            window.location.href = 'leaderboard.html';
            break;
        case 'Skills':
            // Skills navigation removed
            break;
        default:
            console.log('Navigation:', text);
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '1000',
        animation: 'slideIn 0.3s ease-out',
        maxWidth: '300px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    });
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.backgroundColor = '#10b981';
            break;
        case 'error':
            notification.style.backgroundColor = '#ef4444';
            break;
        case 'info':
        default:
            notification.style.backgroundColor = '#3b82f6';
            break;
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add slide out animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

// Add smooth scrolling
document.documentElement.style.scrollBehavior = 'smooth';

// Handle responsive behavior
function handleResize() {
    const isMobile = window.innerWidth <= 768;
    const posts = document.querySelectorAll('.post-card');
    
    posts.forEach(post => {
        if (isMobile) {
            post.classList.add('mobile');
        } else {
            post.classList.remove('mobile');
        }
    });
}

window.addEventListener('resize', debounce(handleResize, 250));
handleResize(); // Initial call

// Add loading states for better UX
function addLoadingState(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function removeLoadingState(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Buy Points Modal for Header
function openBuyPointsModal() {
    // If on profile page, use the profile modal
    if (window.ProfileApp && window.ProfileApp.openBuyPointsModal) {
        window.ProfileApp.openBuyPointsModal();
    } else {
        // Redirect to profile page if not already there
        window.location.href = 'profile.html';
    }
}

// Make points clickable and setup profile navigation
document.addEventListener('DOMContentLoaded', function() {
    const pointsElements = document.querySelectorAll('.points');
    pointsElements.forEach(element => {
        element.style.cursor = 'pointer';
        element.title = 'Click to buy more points';
    });
    
    // Setup profile navigation
    const userProfiles = document.querySelectorAll('.user-profile');
    userProfiles.forEach(element => {
        element.title = 'Go to Profile';
    });
});

// Profile navigation function
function goToProfile() {
    window.location.href = 'profile.html';
}

// Challenge Handling Functions
function handleChallengeAccept(event, post) {
    const challengeTitle = post.querySelector('.post-content h3')?.textContent || 
                          post.querySelector('.user-message')?.textContent || 'Challenge';
    const challengeId = post.dataset.challengeId || generateChallengeId(challengeTitle);
    
    // Add acceptance animation
    post.style.transform = 'scale(0.98)';
    post.style.opacity = '0.7';
    
    setTimeout(() => {
        post.style.transform = 'scale(1)';
        post.style.opacity = '1';
        showNotification('Challenge accepted! Opening session...', 'success');
        
        // Navigate to challenge session page
        setTimeout(() => {
            window.location.href = `challenge-session.html?id=${challengeId}`;
        }, 1000);
    }, 300);
    
    // Store accepted challenge
    storeAcceptedChallenge(challengeId, challengeTitle);
    
    console.log('Challenge accepted:', challengeTitle);
}

function handleChallengeDecline(event, post) {
    const challengeTitle = post.querySelector('.post-content h3')?.textContent || 
                          post.querySelector('.user-message')?.textContent || 'Challenge';
    const challengeId = post.dataset.challengeId || generateChallengeId(challengeTitle);
    
    if (confirm('Are you sure you want to decline this challenge? It will be removed from your feed.')) {
        // Add decline animation
        post.style.transform = 'translateX(-100%)';
        post.style.opacity = '0';
        
        setTimeout(() => {
            // Remove from feed
            post.remove();
            showNotification('Challenge declined and removed from feed', 'info');
        }, 300);
        
        // Store declined challenge
        storeDeclinedChallenge(challengeId);
        
        console.log('Challenge declined:', challengeTitle);
    }
}

function generateChallengeId(title) {
    return 'challenge-' + title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
}

function storeAcceptedChallenge(id, title) {
    const accepted = JSON.parse(localStorage.getItem('acceptedChallenges') || '[]');
    if (!accepted.find(c => c.id === id)) {
        accepted.push({
            id: id,
            title: title,
            acceptedAt: new Date().toISOString(),
            status: 'accepted'
        });
        localStorage.setItem('acceptedChallenges', JSON.stringify(accepted));
    }
}

function storeDeclinedChallenge(id) {
    const declined = JSON.parse(localStorage.getItem('declinedChallenges') || '[]');
    if (!declined.includes(id)) {
        declined.push(id);
        localStorage.setItem('declinedChallenges', JSON.stringify(declined));
    }
}

function filterDeclinedChallenges() {
    const declined = JSON.parse(localStorage.getItem('declinedChallenges') || '[]');
    const challengePosts = document.querySelectorAll('.post-card[data-challenge-id]');
    
    challengePosts.forEach(post => {
        const challengeId = post.dataset.challengeId;
        if (declined.includes(challengeId)) {
            post.remove();
        }
    });
}

// Helper Functions
function getUserNameFromPost(post) {
    const userNameElement = post.querySelector('.user-name') || 
                           post.querySelector('.username');
    return userNameElement ? userNameElement.textContent : 'Unknown User';
}

// User Session Redirection Functions
function redirectToUserSession(post, userName, action) {
    // Extract user data from post
    const userType = post.querySelector('.user-type')?.textContent?.toLowerCase() || 'learner';
    const points = extractPointsFromPost(post);
    const message = extractMessageFromPost(post);
    const skills = extractSkillsFromPost(post);
    
    // Build URL parameters
    const params = new URLSearchParams({
        user: userName,
        type: userType,
        points: points,
        action: action
    });
    
    if (message) {
        params.set('message', encodeURIComponent(message));
    }
    
    if (skills.length > 0) {
        params.set('skills', skills.join(','));
    }
    
    // Navigate to user session page
    window.location.href = `user-session.html?${params.toString()}`;
}

function extractPointsFromPost(post) {
    // Try to find points in the post
    const pointsElement = post.querySelector('.points-info span') || 
                         post.querySelector('.points span');
    
    if (pointsElement) {
        const pointsText = pointsElement.textContent;
        const pointsMatch = pointsText.match(/(\d+)/);
        return pointsMatch ? pointsMatch[1] : '100';
    }
    
    return '100'; // Default points
}

function extractMessageFromPost(post) {
    // Try to find the main message/content
    const messageElement = post.querySelector('.post-content p') ||
                          post.querySelector('.user-message') ||
                          post.querySelector('.post-text');
    
    return messageElement ? messageElement.textContent.trim() : '';
}

function extractSkillsFromPost(post) {
    // Extract skill tags from the post
    const skillElements = post.querySelectorAll('.skill-tag.small, .skill-tag:not(.primary):not(.secondary)');
    const skills = [];
    
    skillElements.forEach(element => {
        const skill = element.textContent.trim();
        if (skill && !skills.includes(skill)) {
            skills.push(skill);
        }
    });
    
    return skills;
}

// Listen for challenge declined events from session page
window.addEventListener('challengeDeclined', function(event) {
    const challengeId = event.detail.challengeId;
    const challengePost = document.querySelector(`[data-challenge-id="${challengeId}"]`);
    if (challengePost) {
        challengePost.remove();
    }
});

// Initialize challenge filtering on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(filterDeclinedChallenges, 100);
});

// Export functions for potential testing
window.PeerPro = {
    handleSearch,
    handleSkillFilter,
    showNotification,
    debounce,
    openBuyPointsModal,
    goToProfile,
    handleChallengeAccept,
    handleChallengeDecline,
    filterDeclinedChallenges,
    redirectToUserSession,
    extractPointsFromPost,
    extractMessageFromPost,
    extractSkillsFromPost,
    getUserNameFromPost
};