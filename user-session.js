// User Session Page Functionality

// Initialize page when loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeUserSession();
    setupEventListeners();
});

function initializeUserSession() {
    // Set minimum date to today
    const dateInput = document.getElementById('sessionDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
    
    // Load user data from URL parameters
    loadUserData();
}

function setupEventListeners() {
    // Close modal when clicking outside
    const modal = document.getElementById('sessionModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeSessionModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modal = document.getElementById('sessionModal');
            if (modal && modal.classList.contains('active')) {
                closeSessionModal();
            }
        }
    });
}

function loadUserData() {
    // Get user data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const userName = urlParams.get('user') || 'Sarah Johnson';
    const userType = urlParams.get('type') || 'learner';
    const points = urlParams.get('points') || '180';
    const message = urlParams.get('message') || '';
    const skills = urlParams.get('skills') || 'React,Redux,JavaScript,State Management';
    
    // Update page content with user data
    updateUserInfo(userName, userType, points);
    updateRequestContent(message, skills);
    updateUserAvatar(userName);
}

function updateUserInfo(name, type, points) {
    // Update user name
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        userNameElement.textContent = name;
    }
    
    // Update user type badge
    const userTypeBadge = document.getElementById('userTypeBadge');
    if (userTypeBadge) {
        userTypeBadge.textContent = type === 'mentor' ? 'Mentor' : 'Learner';
        userTypeBadge.className = `user-type-badge ${type}`;
    }
    
    // Update points
    const pointsElement = document.getElementById('pointsOffered');
    if (pointsElement) {
        pointsElement.textContent = `${points} pts`;
    }
}

function updateUserAvatar(name) {
    const avatar = document.getElementById('userAvatarLarge');
    if (avatar && name) {
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
        avatar.textContent = initials;
        
        // Set avatar color based on name
        const colors = [
            'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
        ];
        const colorIndex = name.length % colors.length;
        avatar.style.background = colors[colorIndex];
    }
}

function updateRequestContent(message, skills) {
    // Update request text if provided
    if (message) {
        const requestText = document.getElementById('requestText');
        if (requestText) {
            requestText.textContent = decodeURIComponent(message);
        }
    }
    
    // Update skills if provided
    if (skills) {
        const skillsArray = skills.split(',');
        const skillTagsContainer = document.getElementById('skillTags');
        if (skillTagsContainer && skillsArray.length > 0) {
            skillTagsContainer.innerHTML = '';
            skillsArray.forEach(skill => {
                const tag = document.createElement('span');
                tag.className = 'skill-tag';
                tag.textContent = skill.trim();
                skillTagsContainer.appendChild(tag);
            });
        }
    }
}

function goBack() {
    // Check if there's a previous page in history
    if (window.history.length > 1) {
        window.history.back();
    } else {
        // Fallback to feed page
        window.location.href = 'index.html';
    }
}

function declineSession() {
    const userName = document.getElementById('userName').textContent;
    
    if (confirm(`Are you sure you want to decline the mentoring request from ${userName}? This action cannot be undone.`)) {
        // Show declining animation
        showDeclineAnimation();
        
        // Redirect back to feed after animation
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

function showDeclineAnimation() {
    const overlay = document.createElement('div');
    overlay.className = 'decline-overlay';
    overlay.innerHTML = `
        <div class="decline-content">
            <div class="decline-icon">
                <i class="fas fa-times-circle"></i>
            </div>
            <h3>Request Declined</h3>
            <p>The mentoring request has been declined.</p>
        </div>
    `;
    
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(239, 68, 68, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        color: white;
    `;
    
    const content = overlay.querySelector('.decline-content');
    content.style.cssText = `
        text-align: center;
        padding: 40px;
        border-radius: 12px;
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.remove();
    }, 2000);
}

function scheduleSession() {
    const sessionDate = document.getElementById('sessionDate').value;
    const sessionTime = document.getElementById('sessionTime').value;
    const sessionDuration = document.getElementById('sessionDuration').value;
    const sessionType = document.getElementById('sessionType').value;
    const sessionNotes = document.getElementById('sessionNotes').value;
    
    // Validate form
    if (!sessionDate || !sessionTime || !sessionDuration || !sessionType) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Create session details
    const sessionDateTime = new Date(`${sessionDate}T${sessionTime}:00`);
    const endDateTime = new Date(sessionDateTime.getTime() + (parseInt(sessionDuration) * 60000));
    
    // Get user details
    const userName = document.getElementById('userName').textContent;
    const points = document.getElementById('pointsOffered').textContent;
    
    // Store session data
    storeScheduledSession({
        userName: userName,
        date: sessionDateTime.toISOString(),
        duration: sessionDuration,
        type: sessionType,
        notes: sessionNotes,
        points: points
    });
    
    // Show success modal
    showSessionModal(userName, sessionDateTime, sessionDuration, sessionType, points);
    
    // Create Google Calendar event
    createGoogleCalendarEvent(userName, sessionDateTime, endDateTime, sessionType, sessionNotes);
}

function storeScheduledSession(sessionData) {
    const sessions = JSON.parse(localStorage.getItem('scheduledSessions') || '[]');
    sessions.push({
        ...sessionData,
        id: generateSessionId(),
        scheduledAt: new Date().toISOString(),
        status: 'scheduled'
    });
    localStorage.setItem('scheduledSessions', JSON.stringify(sessions));
}

function generateSessionId() {
    return 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function createGoogleCalendarEvent(userName, startTime, endTime, type, notes) {
    const formatDate = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const startTimeFormatted = formatDate(startTime);
    const endTimeFormatted = formatDate(endTime);
    
    const eventTitle = `PeerPro Mentoring Session with ${userName}`;
    const eventDescription = `
Mentoring Session Details:
- Learner: ${userName}
- Type: ${type}
- Platform: PeerPro Learning Platform

${notes ? 'Preparation Notes:\n' + notes : ''}

This session was scheduled through PeerPro platform.
    `.trim();
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startTimeFormatted}/${endTimeFormatted}&details=${encodeURIComponent(eventDescription)}&location=Google+Meet`;
    
    // Open Google Calendar in new tab after delay
    setTimeout(() => {
        window.open(googleCalendarUrl, '_blank');
    }, 2000);
}

function showSessionModal(userName, dateTime, duration, type, points) {
    const modal = document.getElementById('sessionModal');
    if (modal) {
        // Update modal content
        document.getElementById('modalUserName').textContent = userName;
        document.getElementById('modalDate').textContent = dateTime.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const startTime = dateTime.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        const endTime = new Date(dateTime.getTime() + (parseInt(duration) * 60000)).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        
        document.getElementById('modalTime').textContent = `${startTime} - ${endTime}`;
        document.getElementById('modalType').textContent = getTypeDescription(type);
        document.getElementById('modalPoints').textContent = `You'll earn ${points} upon completion`;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function getTypeDescription(type) {
    const typeMap = {
        'video': 'Google Meet Session',
        'screen-share': 'Screen Sharing Session',
        'code-review': 'Code Review Session',
        'pair-programming': 'Pair Programming Session'
    };
    return typeMap[type] || 'Mentoring Session';
}

function closeSessionModal() {
    const modal = document.getElementById('sessionModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function goToProfile() {
    closeSessionModal();
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 300);
}

// Update user points after successful session
function updateUserPoints() {
    const pointsText = document.getElementById('pointsOffered').textContent;
    const pointsEarned = parseInt(pointsText.match(/\d+/)[0]);
    
    const currentPoints = parseInt(localStorage.getItem('userPoints') || '1000');
    const newPoints = currentPoints + pointsEarned;
    localStorage.setItem('userPoints', newPoints.toString());
    
    // Update header points display
    const headerPoints = document.querySelector('.points span');
    if (headerPoints) {
        headerPoints.textContent = `${newPoints} pts`;
    }
}

// Export functions for potential use
window.UserSession = {
    loadUserData,
    scheduleSession,
    declineSession,
    goBack,
    closeSessionModal,
    goToProfile
};