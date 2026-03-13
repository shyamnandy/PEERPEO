// Leaderboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeLeaderboard();
});

function initializeLeaderboard() {
    setupTabNavigation();
    setupFilterDropdown();
    animatePodium();
    setupMentorInteractions();
}

// Tab Navigation
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(`${targetTab}-tab`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Trigger animation for mentor items
            animateMentorItems();
        });
    });
}

// Filter Dropdown
function setupFilterDropdown() {
    const filterSelect = document.getElementById('filterSelect');
    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
            const selectedFilter = e.target.value;
            handleFilterChange(selectedFilter);
        });
    }
}

function handleFilterChange(filter) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    switch(filter) {
        case 'mentors':
            // Show only mentors tab
            tabButtons[0].click();
            tabButtons[1].style.display = 'none';
            break;
        case 'learners':
            // Show only learners tab
            tabButtons[1].click();
            tabButtons[0].style.display = 'none';
            break;
        case 'all':
        default:
            // Show all tabs
            tabButtons.forEach(btn => btn.style.display = 'block');
            break;
    }
}

// Podium Animation
function animatePodium() {
    const podiumPositions = document.querySelectorAll('.podium-position');
    
    // Initially hide podium positions
    podiumPositions.forEach(position => {
        position.style.opacity = '0';
        position.style.transform = 'translateY(50px)';
    });
    
    // Animate them in sequence
    setTimeout(() => {
        podiumPositions.forEach((position, index) => {
            setTimeout(() => {
                position.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                position.style.opacity = '1';
                position.style.transform = 'translateY(0)';
                
                // Add bounce effect for the champion
                if (position.classList.contains('first')) {
                    setTimeout(() => {
                        position.style.transform = 'translateY(-10px)';
                        setTimeout(() => {
                            position.style.transform = 'translateY(0)';
                        }, 200);
                    }, 300);
                }
            }, index * 200);
        });
    }, 300);
}

// Mentor Items Animation
function animateMentorItems() {
    const mentorItems = document.querySelectorAll('.mentor-item');
    
    mentorItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

// Mentor Interactions
function setupMentorInteractions() {
    const mentorItems = document.querySelectorAll('.mentor-item');
    
    mentorItems.forEach(item => {
        item.addEventListener('click', () => {
            const mentorName = item.querySelector('.mentor-name').textContent;
            handleMentorClick(mentorName, item);
        });
        
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function handleMentorClick(mentorName, element) {
    // Add click animation
    element.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        element.style.transform = 'translateY(-4px) scale(1.02)';
        showMentorProfile(mentorName);
    }, 150);
}

function showMentorProfile(mentorName) {
    // Create and show mentor profile modal
    const modal = createMentorModal(mentorName);
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function createMentorModal(mentorName) {
    const modal = document.createElement('div');
    modal.className = 'mentor-modal';
    
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>${mentorName}'s Profile</h3>
                <button class="close-btn" onclick="closeMentorModal(this)">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>Detailed mentor profile coming soon!</p>
                <div class="modal-actions">
                    <button class="btn-primary" onclick="contactMentor('${mentorName}')">
                        <i class="fas fa-message"></i>
                        Contact Mentor
                    </button>
                    <button class="btn-secondary" onclick="viewSessions('${mentorName}')">
                        <i class="fas fa-calendar"></i>
                        View Sessions
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    return modal;
}

function closeMentorModal(button) {
    const modal = button.closest('.mentor-modal');
    modal.style.opacity = '0';
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

function contactMentor(mentorName) {
    showNotification(`Opening chat with ${mentorName}...`, 'info');
    closeMentorModal(event.target);
}

function viewSessions(mentorName) {
    showNotification(`Loading ${mentorName}'s available sessions...`, 'info');
    closeMentorModal(event.target);
}

// Search functionality for leaderboard
function setupLeaderboardSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            filterMentorsBySearch(query);
        });
    }
}

function filterMentorsBySearch(query) {
    const mentorItems = document.querySelectorAll('.mentor-item');
    
    mentorItems.forEach(item => {
        const mentorName = item.querySelector('.mentor-name').textContent.toLowerCase();
        const skills = Array.from(item.querySelectorAll('.skill-tag.mini'))
            .map(tag => tag.textContent.toLowerCase()).join(' ');
        
        const matches = mentorName.includes(query) || skills.includes(query) || query === '';
        
        if (matches) {
            item.style.display = 'flex';
            item.style.animation = 'slideIn 0.3s ease-out';
        } else {
            item.style.display = 'none';
        }
    });
}

// Points animation
function animatePointsUpdate(element, newPoints) {
    const currentPoints = parseInt(element.textContent);
    const increment = Math.ceil((newPoints - currentPoints) / 20);
    let current = currentPoints;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= newPoints) {
            current = newPoints;
            clearInterval(timer);
        }
        element.textContent = current;
    }, 50);
}

// Ranking change animations
function animateRankingChange(item, newPosition) {
    item.style.transform = 'translateX(-100%)';
    item.style.opacity = '0.5';
    
    setTimeout(() => {
        // Update position in DOM
        const parent = item.parentNode;
        const items = Array.from(parent.children);
        parent.removeChild(item);
        
        if (newPosition === 0) {
            parent.insertBefore(item, parent.firstChild);
        } else {
            parent.insertBefore(item, items[newPosition]);
        }
        
        // Animate back in
        setTimeout(() => {
            item.style.transform = 'translateX(0)';
            item.style.opacity = '1';
        }, 100);
    }, 300);
}

// Achievement notifications
function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div class="achievement-content">
            <i class="fas fa-trophy"></i>
            <div class="achievement-text">
                <h4>Achievement Unlocked!</h4>
                <p>${achievement}</p>
            </div>
        </div>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
        color: 'white',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 8px 30px rgba(251, 191, 36, 0.3)',
        zIndex: '1001',
        animation: 'achievementSlide 0.5s ease-out',
        maxWidth: '320px'
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'achievementSlide 0.5s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 4000);
}

// Leaderboard data refresh
function refreshLeaderboardData() {
    showNotification('Refreshing leaderboard data...', 'info');
    
    // Simulate data loading
    setTimeout(() => {
        animateMentorItems();
        showNotification('Leaderboard updated successfully!', 'success');
    }, 1500);
}

// Auto-refresh every 5 minutes
setInterval(refreshLeaderboardData, 300000);

// Add achievement animation styles
const achievementStyle = document.createElement('style');
achievementStyle.textContent = `
    @keyframes achievementSlide {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .achievement-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .achievement-content i {
        font-size: 24px;
        color: white;
    }
    
    .achievement-text h4 {
        margin: 0 0 4px 0;
        font-size: 14px;
        font-weight: 600;
    }
    
    .achievement-text p {
        margin: 0;
        font-size: 12px;
        opacity: 0.9;
    }
    
    .mentor-modal.active {
        opacity: 1 !important;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
    }
    
    .modal-content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 16px;
        padding: 24px;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid #e2e8f0;
    }
    
    .modal-header h3 {
        margin: 0;
        color: #1e293b;
        font-size: 18px;
    }
    
    .close-btn {
        background: none;
        border: none;
        font-size: 18px;
        color: #64748b;
        cursor: pointer;
        padding: 4px;
    }
    
    .modal-actions {
        display: flex;
        gap: 12px;
        margin-top: 20px;
    }
    
    .btn-primary, .btn-secondary {
        flex: 1;
        padding: 12px;
        border: none;
        border-radius: 8px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-size: 14px;
    }
    
    .btn-primary {
        background: #3b82f6;
        color: white;
    }
    
    .btn-secondary {
        background: #f1f5f9;
        color: #64748b;
    }
`;
document.head.appendChild(achievementStyle);

// Initialize leaderboard search if search input exists
setupLeaderboardSearch();

// Export functions for global access
window.LeaderboardApp = {
    refreshLeaderboardData,
    showAchievementNotification,
    animatePointsUpdate,
    filterMentorsBySearch,
    contactMentor,
    viewSessions
};