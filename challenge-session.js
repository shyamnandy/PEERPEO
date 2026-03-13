// Challenge Session Functionality

// Initialize page when loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
});

function initializePage() {
    // Set minimum date to today
    const dateInput = document.getElementById('meetingDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
    
    // Load challenge data from URL parameters or storage
    loadChallengeData();
}

function setupEventListeners() {
    // Star rating functionality
    const starRating = document.querySelector('.star-rating');
    if (starRating) {
        const stars = starRating.querySelectorAll('i');
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', () => highlightStars(index + 1));
            star.addEventListener('mouseleave', () => resetStars());
            star.addEventListener('click', () => setRating(index + 1));
        });
    }
}

function loadChallengeData() {
    // Get challenge ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const challengeId = urlParams.get('id');
    
    if (challengeId) {
        // Load specific challenge data
        // This would typically fetch from an API
        console.log('Loading challenge:', challengeId);
    }
}

function goBack() {
    // Check if there's a previous page in history
    if (window.history.length > 1) {
        window.history.back();
    } else {
        // Fallback to challenges page
        window.location.href = 'index.html';
    }
}

function scheduleMeeting() {
    const meetingDate = document.getElementById('meetingDate').value;
    const meetingTime = document.getElementById('meetingTime').value;
    const meetingDuration = document.getElementById('meetingDuration').value;
    const meetingNotes = document.getElementById('meetingNotes').value;
    
    // Validate form
    if (!meetingDate || !meetingTime || !meetingDuration) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Create meeting details
    const meetingDateTime = new Date(`${meetingDate}T${meetingTime}:00`);
    const endDateTime = new Date(meetingDateTime.getTime() + (parseInt(meetingDuration) * 60000));
    
    // Format dates for Google Calendar
    const formatDate = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const startTime = formatDate(meetingDateTime);
    const endTime = formatDate(endDateTime);
    
    // Meeting details
    const meetingTitle = 'PeerPro Challenge Kickoff - AI Customer Support Chatbot';
    const meetingDescription = `
Challenge: AI-Powered Customer Support Chatbot
Company: TechCorp Solutions
Duration: ${meetingDuration} minutes

${meetingNotes ? 'Additional Notes:\n' + meetingNotes : ''}

This meeting was scheduled through PeerPro platform.
    `.trim();
    
    // Google Meet integration
    const googleMeetUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(meetingTitle)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(meetingDescription)}&location=Google+Meet`;
    
    // Show confirmation
    showMeetingConfirmation(meetingDateTime, meetingDuration);
    
    // Open Google Calendar in new tab
    setTimeout(() => {
        window.open(googleMeetUrl, '_blank');
    }, 1500);
}

function showMeetingConfirmation(dateTime, duration) {
    const confirmation = document.createElement('div');
    confirmation.className = 'meeting-confirmation';
    confirmation.innerHTML = `
        <div class="confirmation-content">
            <div class="confirmation-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Meeting Scheduled!</h3>
            <p>Your meeting has been scheduled for:</p>
            <div class="meeting-details">
                <div><strong>Date:</strong> ${dateTime.toLocaleDateString()}</div>
                <div><strong>Time:</strong> ${dateTime.toLocaleTimeString()}</div>
                <div><strong>Duration:</strong> ${duration} minutes</div>
            </div>
            <p>Google Calendar will open to finalize the meeting details.</p>
        </div>
    `;
    
    confirmation.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        padding: 20px;
    `;
    
    const content = confirmation.querySelector('.confirmation-content');
    content.style.cssText = `
        background: white;
        padding: 32px;
        border-radius: 12px;
        text-align: center;
        max-width: 400px;
        width: 100%;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(confirmation);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        confirmation.remove();
    }, 3000);
}

function declineChallenge() {
    if (confirm('Are you sure you want to decline this challenge? This action cannot be undone.')) {
        // Show declining animation
        showDeclineAnimation();
        
        // Remove from feeds and update status
        setTimeout(() => {
            removeChallengeFromFeeds();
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
            <h3>Challenge Declined</h3>
            <p>This challenge has been removed from your feed.</p>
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
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.remove();
    }, 2000);
}

function removeChallengeFromFeeds() {
    // Get challenge ID
    const urlParams = new URLSearchParams(window.location.search);
    const challengeId = urlParams.get('id') || 'challenge-1';
    
    // Store declined challenge in localStorage
    const declinedChallenges = JSON.parse(localStorage.getItem('declinedChallenges') || '[]');
    if (!declinedChallenges.includes(challengeId)) {
        declinedChallenges.push(challengeId);
        localStorage.setItem('declinedChallenges', JSON.stringify(declinedChallenges));
    }
    
    // Update feeds to hide this challenge
    updateFeedsChallenges();
}

function updateFeedsChallenges() {
    // This function would be called to refresh the feeds
    // and remove declined challenges from display
    const event = new CustomEvent('challengeDeclined', {
        detail: { challengeId: new URLSearchParams(window.location.search).get('id') }
    });
    window.dispatchEvent(event);
}

function finishChallenge() {
    // Open rating modal
    openRatingModal();
}

function openRatingModal() {
    const modal = document.getElementById('ratingModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset rating
        resetRatingModal();
    }
}

function closeRatingModal() {
    const modal = document.getElementById('ratingModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function resetRatingModal() {
    const starRating = document.querySelector('.star-rating');
    if (starRating) {
        starRating.setAttribute('data-rating', '0');
        const stars = starRating.querySelectorAll('i');
        stars.forEach(star => star.classList.remove('active'));
    }
    
    const labels = document.querySelectorAll('.rating-label');
    labels.forEach(label => label.classList.remove('active'));
    
    const textarea = document.getElementById('feedbackText');
    if (textarea) {
        textarea.value = '';
    }
}

function highlightStars(rating) {
    const starRating = document.querySelector('.star-rating');
    if (starRating) {
        const stars = starRating.querySelectorAll('i');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.style.color = '#fbbf24';
                star.style.transform = 'scale(1.1)';
            } else {
                star.style.color = '#d1d5db';
                star.style.transform = 'scale(1)';
            }
        });
        
        // Update label
        updateRatingLabel(rating);
    }
}

function resetStars() {
    const starRating = document.querySelector('.star-rating');
    if (starRating) {
        const currentRating = parseInt(starRating.getAttribute('data-rating')) || 0;
        const stars = starRating.querySelectorAll('i');
        
        stars.forEach((star, index) => {
            if (index < currentRating) {
                star.style.color = '#fbbf24';
                star.style.transform = 'scale(1.1)';
                star.classList.add('active');
            } else {
                star.style.color = '#d1d5db';
                star.style.transform = 'scale(1)';
                star.classList.remove('active');
            }
        });
        
        updateRatingLabel(currentRating);
    }
}

function setRating(rating) {
    const starRating = document.querySelector('.star-rating');
    if (starRating) {
        starRating.setAttribute('data-rating', rating.toString());
        
        const stars = starRating.querySelectorAll('i');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
                star.style.color = '#fbbf24';
                star.style.transform = 'scale(1.1)';
            } else {
                star.classList.remove('active');
                star.style.color = '#d1d5db';
                star.style.transform = 'scale(1)';
            }
        });
        
        updateRatingLabel(rating);
    }
}

function updateRatingLabel(rating) {
    const labels = document.querySelectorAll('.rating-label');
    labels.forEach((label, index) => {
        if (index + 1 === rating) {
            label.classList.add('active');
        } else {
            label.classList.remove('active');
        }
    });
}

function submitRating() {
    const starRating = document.querySelector('.star-rating');
    const rating = parseInt(starRating.getAttribute('data-rating'));
    const feedback = document.getElementById('feedbackText').value;
    
    if (rating === 0) {
        alert('Please select a rating');
        return;
    }
    
    // Store rating data
    const ratingData = {
        challengeId: new URLSearchParams(window.location.search).get('id') || 'challenge-1',
        rating: rating,
        feedback: feedback,
        timestamp: new Date().toISOString(),
        challengeTitle: 'AI-Powered Customer Support Chatbot',
        company: 'TechCorp Solutions'
    };
    
    // Save to localStorage
    const ratings = JSON.parse(localStorage.getItem('challengeRatings') || '[]');
    ratings.push(ratingData);
    localStorage.setItem('challengeRatings', JSON.stringify(ratings));
    
    // Show success message
    showRatingSuccess(rating);
    
    // Close modal and redirect
    setTimeout(() => {
        closeRatingModal();
        updateUserPoints(rating);
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }, 2000);
}

function showRatingSuccess(rating) {
    const modal = document.getElementById('ratingModal');
    const ratingBody = modal.querySelector('.rating-body');
    
    const successContent = document.createElement('div');
    successContent.className = 'rating-success';
    successContent.innerHTML = `
        <div class="success-icon">
            <i class="fas fa-check-circle"></i>
        </div>
        <h3>Thank You!</h3>
        <p>Your ${rating}-star rating has been submitted successfully.</p>
        <div class="points-earned">
            <i class="fas fa-star"></i>
            <span>+${rating * 100} points earned!</span>
        </div>
    `;
    
    successContent.style.cssText = `
        text-align: center;
        padding: 40px 20px;
    `;
    
    ratingBody.innerHTML = '';
    ratingBody.appendChild(successContent);
}

function updateUserPoints(rating) {
    // Calculate points based on rating
    const pointsEarned = rating * 100;
    
    // Update points in localStorage or send to server
    const currentPoints = parseInt(localStorage.getItem('userPoints') || '1000');
    const newPoints = currentPoints + pointsEarned;
    localStorage.setItem('userPoints', newPoints.toString());
    
    // Update points display if on the same page
    const pointsDisplay = document.querySelector('.points span');
    if (pointsDisplay) {
        pointsDisplay.textContent = `${newPoints} pts`;
    }
    
    // Trigger points animation
    animatePointsIncrease(pointsEarned);
}

function animatePointsIncrease(points) {
    const pointsElement = document.querySelector('.points');
    if (pointsElement) {
        const animation = document.createElement('div');
        animation.className = 'points-animation';
        animation.textContent = `+${points}`;
        animation.style.cssText = `
            position: absolute;
            color: #10b981;
            font-weight: bold;
            font-size: 14px;
            animation: pointsFloat 2s ease-out forwards;
            pointer-events: none;
            z-index: 1000;
        `;
        
        pointsElement.style.position = 'relative';
        pointsElement.appendChild(animation);
        
        setTimeout(() => {
            animation.remove();
        }, 2000);
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('ratingModal');
    if (modal && modal.classList.contains('active') && event.target === modal) {
        closeRatingModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('ratingModal');
        if (modal && modal.classList.contains('active')) {
            closeRatingModal();
        }
    }
});

// Add CSS animation for points
const style = document.createElement('style');
style.textContent = `
    @keyframes pointsFloat {
        0% {
            opacity: 1;
            transform: translateY(0px);
        }
        100% {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
`;
document.head.appendChild(style);