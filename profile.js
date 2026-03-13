// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeProfile();
});

function initializeProfile() {
    setupTabNavigation();
    setupProfileInteractions();
    setupBuyPointsModal();
    animateStatsCards();
}

// Tab Navigation for Profile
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
        });
    });
}

// Profile Interactions
function setupProfileInteractions() {
    // Edit Profile Button
    const editProfileBtn = document.querySelector('.edit-profile-btn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', handleEditProfile);
    }

    // Verify Skills Button
    const verifySkillsBtn = document.querySelector('.verify-skills-btn');
    if (verifySkillsBtn) {
        verifySkillsBtn.addEventListener('click', handleVerifySkills);
    }

    // Create Post Button
    const createPostBtn = document.querySelector('.empty-state .create-post-btn');
    if (createPostBtn) {
        createPostBtn.addEventListener('click', handleCreatePost);
    }

    // Browse Mentors Button
    const browseMentorsBtn = document.querySelector('.browse-mentors-btn');
    if (browseMentorsBtn) {
        browseMentorsBtn.addEventListener('click', handleBrowseMentors);
    }

    // Skill Badges
    const skillBadges = document.querySelectorAll('.skill-badge');
    skillBadges.forEach(badge => {
        badge.addEventListener('click', handleSkillClick);
    });
}

function handleEditProfile() {
    showNotification('Edit Profile feature coming soon!', 'info');
    console.log('Edit profile clicked');
}

function handleVerifySkills() {
    showNotification('Skill verification process starting...', 'info');
    console.log('Verify skills clicked');
}

function handleCreatePost() {
    // Redirect to main feed page with create post modal
    window.location.href = 'index.html';
}

function handleBrowseMentors() {
    // Redirect to leaderboard to browse mentors
    window.location.href = 'leaderboard.html';
}

function handleSkillClick(event) {
    const skillBadge = event.currentTarget;
    const skillName = skillBadge.querySelector('.skill-name').textContent;
    const isVerified = skillBadge.classList.contains('verified');
    
    if (isVerified) {
        showNotification(`${skillName} skill is verified!`, 'success');
    } else {
        showNotification(`${skillName} skill verification pending...`, 'info');
    }
}

// Stats Cards Animation
function animateStatsCards() {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Buy Points Modal Functions
function setupBuyPointsModal() {
    const purchaseButtons = document.querySelectorAll('.purchase-btn');
    purchaseButtons.forEach(btn => {
        btn.addEventListener('click', handlePurchase);
    });
}

function openBuyPointsModal() {
    const modal = document.getElementById('buyPointsModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate packages
        const packages = document.querySelectorAll('.package-card');
        packages.forEach((pkg, index) => {
            pkg.style.opacity = '0';
            pkg.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                pkg.style.transition = 'all 0.4s ease-out';
                pkg.style.opacity = '1';
                pkg.style.transform = 'translateY(0)';
            }, index * 100 + 200);
        });
    }
}

function closeBuyPointsModal() {
    const modal = document.getElementById('buyPointsModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function handlePurchase(event) {
    const packageCard = event.target.closest('.package-card');
    const packageName = packageCard.querySelector('h3').textContent;
    const points = packageCard.querySelector('.points-amount').textContent;
    const price = packageCard.querySelector('.price-main').textContent;
    
    // Add loading state
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Processing...';
    button.disabled = true;
    
    // Simulate purchase process
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        
        // Close modal and show success
        closeBuyPointsModal();
        showPurchaseSuccess(packageName, points, price);
        
        // Update points in header (simulate)
        updateUserPoints(points);
    }, 2000);
}

function showPurchaseSuccess(packageName, points, price) {
    const notification = document.createElement('div');
    notification.className = 'purchase-success-notification';
    notification.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <div class="success-text">
                <h4>Purchase Successful!</h4>
                <p>You've purchased ${packageName} (${points} points) for ${price}</p>
            </div>
        </div>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #10b981, #059669)',
        color: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 8px 30px rgba(16, 185, 129, 0.3)',
        zIndex: '1001',
        animation: 'successSlide 0.5s ease-out',
        maxWidth: '350px'
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'successSlide 0.5s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 5000);
}

function updateUserPoints(newPoints) {
    const pointsElements = document.querySelectorAll('.points span, .stat-number');
    const pointsToAdd = parseInt(newPoints.replace(',', ''));
    
    pointsElements.forEach(element => {
        if (element.textContent.includes('pts') || element.textContent === '1000') {
            const currentPoints = parseInt(element.textContent.replace(/[^\d]/g, ''));
            const newTotal = currentPoints + pointsToAdd;
            
            // Animate points update
            animatePointsUpdate(element, newTotal);
        }
    });
}

function animatePointsUpdate(element, newPoints) {
    const currentPoints = parseInt(element.textContent.replace(/[^\d]/g, ''));
    const increment = Math.ceil((newPoints - currentPoints) / 30);
    let current = currentPoints;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= newPoints) {
            current = newPoints;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('pts')) {
            element.textContent = `${current} pts`;
        } else {
            element.textContent = current;
        }
    }, 50);
}

// Skill Badge Interactions
function addNewSkill() {
    showNotification('Add new skill feature coming soon!', 'info');
}

function verifySkill(skillName) {
    showNotification(`Verifying ${skillName} skill...`, 'info');
    
    // Simulate verification process
    setTimeout(() => {
        showNotification(`${skillName} skill verified successfully!`, 'success');
    }, 2000);
}

// Profile Data Management
function loadProfileData() {
    // Simulate loading profile data
    const profileData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        joinDate: '01/01/2025',
        currentPoints: 1000,
        totalEarned: 2450,
        averageRating: 4.7,
        completedSessions: 20,
        skills: [
            { name: 'React', level: 'Advanced', verified: true },
            { name: 'JavaScript', level: 'Expert', verified: true },
            { name: 'TypeScript', level: 'Intermediate', verified: true },
            { name: 'CSS', level: 'Advanced', verified: false }
        ]
    };
    
    return profileData;
}

function updateProfileStats() {
    const stats = document.querySelectorAll('.stat-number');
    const profileData = loadProfileData();
    
    stats[0].textContent = profileData.currentPoints;
    stats[1].textContent = profileData.totalEarned;
    stats[2].textContent = profileData.averageRating;
    stats[3].textContent = profileData.completedSessions;
}

// Profile Image Upload
function handleProfileImageUpload() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const avatar = document.querySelector('.user-avatar.profile-main');
                avatar.style.backgroundImage = `url(${e.target.result})`;
                avatar.style.backgroundSize = 'cover';
                avatar.style.backgroundPosition = 'center';
                avatar.innerHTML = '';
                
                showNotification('Profile picture updated!', 'success');
            };
            reader.readAsDataURL(file);
        }
    });
    
    input.click();
}

// Add click event to profile avatar for image upload
document.addEventListener('DOMContentLoaded', () => {
    const profileAvatar = document.querySelector('.user-avatar.profile-main');
    if (profileAvatar) {
        profileAvatar.addEventListener('click', handleProfileImageUpload);
        profileAvatar.style.cursor = 'pointer';
        profileAvatar.title = 'Click to change profile picture';
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key to close modal
    if (e.key === 'Escape') {
        closeBuyPointsModal();
    }
    
    // Ctrl/Cmd + E to edit profile
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        handleEditProfile();
    }
});

// Add success notification styles
const successStyle = document.createElement('style');
successStyle.textContent = `
    @keyframes successSlide {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .success-content {
        display: flex;
        align-items: center;
        gap: 16px;
    }
    
    .success-content i {
        font-size: 28px;
        color: white;
    }
    
    .success-text h4 {
        margin: 0 0 4px 0;
        font-size: 16px;
        font-weight: 600;
    }
    
    .success-text p {
        margin: 0;
        font-size: 14px;
        opacity: 0.9;
    }
`;
document.head.appendChild(successStyle);

// Export functions for global access
window.ProfileApp = {
    openBuyPointsModal,
    closeBuyPointsModal,
    handlePurchase,
    updateUserPoints,
    verifySkill,
    addNewSkill,
    handleProfileImageUpload
};

// Make openBuyPointsModal globally accessible for header points click
window.openBuyPointsModal = openBuyPointsModal;

// Badge Tooltip Functions
function showBadgeTooltip() {
    const tooltip = document.getElementById('badgeTooltip');
    if (tooltip) {
        tooltip.classList.add('show');
    }
}

function hideBadgeTooltip() {
    const tooltip = document.getElementById('badgeTooltip');
    if (tooltip) {
        tooltip.classList.remove('show');
    }
}

// Certificate Download Function
function downloadCertificate() {
    // Show loading state
    const button = document.querySelector('.download-cert-btn');
    const originalHTML = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    button.disabled = true;

    // Simulate certificate generation
    setTimeout(() => {
        // Get user data
        const userName = document.querySelector('.profile-name').textContent;
        const totalEarned = document.querySelector('.stat-card:nth-child(2) .stat-number').textContent;
        const rating = document.querySelector('.stat-card:nth-child(3) .stat-number').textContent;
        const sessions = document.querySelector('.stat-card:nth-child(4) .stat-number').textContent;

        // Create certificate HTML matching exact reference image format
        const certificateHTML = `
            <div id="certificate" style="
                width: 1200px; 
                height: 800px; 
                background: #ffffff;
                color: #333;
                padding: 80px 100px;
                font-family: 'Segoe UI', 'Arial', sans-serif;
                text-align: center;
                position: relative;
                margin: 0 auto;
                border: 12px solid #e8e8e8;
                box-sizing: border-box;
            ">
                <!-- Outer border frame -->
                <div style="
                    width: 100%; 
                    height: 100%; 
                    border: 3px solid #d0d0d0; 
                    padding: 60px 80px; 
                    box-sizing: border-box;
                    position: relative;
                ">
                    
                    <!-- Logo Section -->
                    <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 25px;">
                        <div style="display: flex; align-items: center; gap: 20px;">
                            <!-- Logo blocks -->
                            <div style="display: flex; gap: 4px;">
                                <div style="
                                    width: 45px; 
                                    height: 45px; 
                                    background: #4285f4; 
                                    border-radius: 6px; 
                                    display: flex; 
                                    align-items: center; 
                                    justify-content: center; 
                                    color: white; 
                                    font-weight: bold;
                                    font-size: 18px;
                                ">P</div>
                                <div style="
                                    width: 45px; 
                                    height: 45px; 
                                    background: #ff6b35; 
                                    border-radius: 6px; 
                                    display: flex; 
                                    align-items: center; 
                                    justify-content: center; 
                                    color: white; 
                                    font-weight: bold;
                                    font-size: 18px;
                                ">P</div>
                            </div>
                            <!-- Company name -->
                            <h1 style="
                                font-size: 52px; 
                                font-weight: 600; 
                                color: #2c3e50; 
                                margin: 0;
                                letter-spacing: 1px;
                            ">Peer Pro</h1>
                        </div>
                    </div>
                    
                    <!-- Blue underline -->
                    <div style="width: 500px; height: 4px; background: #4285f4; margin: 0 auto 60px auto;"></div>
                    
                    <!-- Certificate title -->
                    <h2 style="
                        font-size: 42px; 
                        font-weight: 700; 
                        color: #2c3e50; 
                        margin: 0 0 80px 0; 
                        letter-spacing: 3px;
                        text-transform: uppercase;
                    ">CERTIFICATE OF ACHIEVEMENT</h2>
                    
                    <!-- User name -->
                    <h3 style="
                        font-size: 56px; 
                        font-weight: 800; 
                        color: #2c3e50; 
                        margin: 0 0 15px 0; 
                        text-transform: uppercase;
                        letter-spacing: 2px;
                    ">${userName}</h3>
                    
                    <!-- Orange underline for name -->
                    <div style="width: 200px; height: 5px; background: #ff6b35; margin: 0 auto 40px auto;"></div>
                    
                    <!-- Champion title -->
                    <h4 style="
                        font-size: 32px; 
                        font-weight: 600; 
                        color: #4285f4; 
                        margin: 0 0 50px 0;
                        letter-spacing: 1px;
                    ">CHAMPION CONTRIBUTOR</h4>
                    
                    <!-- Description text -->
                    <p style="
                        font-size: 18px; 
                        line-height: 1.8; 
                        color: #666666; 
                        margin: 0 0 60px 0; 
                        max-width: 800px; 
                        margin-left: auto; 
                        margin-right: auto;
                        font-weight: 400;
                    ">
                        Awarded for making substantial contributions to a Peer Pro<br>
                        community by completing a significant number of mentoring sessions,<br>
                        demonstrating exceptional dedication and positive impact on peers.<br>
                        Based on ${sessions} successfully completed sessions and a ${rating}/5.0 average rating.
                    </p>
                    
                    <!-- Badge/Crown icon -->
                    <div style="margin: 60px 0;">
                        <div style="
                            width: 90px; 
                            height: 90px; 
                            background: #4285f4; 
                            border-radius: 20px; 
                            margin: 0 auto; 
                            display: flex; 
                            align-items: center; 
                            justify-content: center;
                            box-shadow: 0 8px 25px rgba(66, 133, 244, 0.3);
                        ">
                            <div style="
                                color: #ffd700; 
                                font-size: 50px;
                                filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.3));
                            ">👑</div>
                        </div>
                    </div>
                    
                    <!-- Footer with signature lines -->
                    <div style="
                        display: flex; 
                        justify-content: space-between; 
                        align-items: center; 
                        margin-top: 80px; 
                        font-size: 16px; 
                        color: #888888;
                        font-style: italic;
                        font-weight: 400;
                    ">
                        <div>Peer Pro Founder</div>
                        <div>Issued: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                    </div>
                    
                </div>
            </div>
        `;

        // Create a temporary container
        const tempContainer = document.createElement('div');
        tempContainer.innerHTML = certificateHTML;
        tempContainer.style.position = 'fixed';
        tempContainer.style.top = '-9999px';
        document.body.appendChild(tempContainer);

        // Use html2canvas to convert to image and download
        if (typeof html2canvas !== 'undefined') {
            html2canvas(tempContainer.querySelector('#certificate'), {
                backgroundColor: null,
                scale: 2
            }).then(canvas => {
                // Create download link
                const link = document.createElement('a');
                link.download = `PeerPro-Certificate-${userName.replace(/\s+/g, '-')}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();

                // Cleanup
                document.body.removeChild(tempContainer);
                
                // Reset button
                button.innerHTML = originalHTML;
                button.disabled = false;
                
                // Show success notification
                showNotification('Certificate downloaded successfully!', 'success');
            });
        } else {
            // Fallback: create a simple text file
            const certificateText = `
PeerPro Certificate of Achievement

This is to certify that ${userName} has successfully completed 
mentoring sessions on the PeerPro platform.

Achievements:
- Total Points Earned: ${totalEarned}
- Average Rating: ${rating}/5
- Sessions Completed: ${sessions}
- Date: ${new Date().toLocaleDateString()}

PeerPro Learning Platform
            `;
            
            const blob = new Blob([certificateText], { type: 'text/plain' });
            const link = document.createElement('a');
            link.download = `PeerPro-Certificate-${userName.replace(/\s+/g, '-')}.txt`;
            link.href = URL.createObjectURL(blob);
            link.click();
            
            // Reset button
            button.innerHTML = originalHTML;
            button.disabled = false;
            
            showNotification('Certificate downloaded as text file!', 'success');
        }
    }, 2000);
}

// Make badge functions globally accessible
window.showBadgeTooltip = showBadgeTooltip;
window.hideBadgeTooltip = hideBadgeTooltip;
window.downloadCertificate = downloadCertificate;