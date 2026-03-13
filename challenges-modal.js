// Challenges Modal Functionality

let challengesModal = null;

// Sample challenges data
const challengesData = [
    {
        id: 1,
        company: {
            name: "TechCorp Solutions",
            type: "Technology • Series B",
            logo: "TC",
            category: "tech"
        },
        title: "Build an AI-Powered Customer Support Chatbot",
        description: "We need an intelligent chatbot that can handle 80% of customer inquiries automatically. The solution should integrate with our existing CRM system, support multiple languages, and learn from interactions to improve over time.",
        skills: ["Python", "Machine Learning", "NLP", "API Integration", "React"],
        reward: "$15,000",
        deadline: "30 days left",
        difficulty: "intermediate",
        featured: true
    },
    {
        id: 2,
        company: {
            name: "GreenEnergy Inc",
            type: "Clean Energy • Startup",
            logo: "GE",
            category: "tech"
        },
        title: "Smart Grid Optimization Algorithm",
        description: "Develop an algorithm to optimize energy distribution in smart grids, reducing waste by 25% and improving reliability. Must handle real-time data from thousands of sensors and predict energy demand patterns.",
        skills: ["Algorithm Design", "IoT", "Data Analytics", "Cloud Computing"],
        reward: "$22,000",
        deadline: "45 days left",
        difficulty: "expert",
        featured: false
    },
    {
        id: 3,
        company: {
            name: "FinanceFlow",
            type: "Fintech • Series A",
            logo: "FF",
            category: "finance"
        },
        title: "Fraud Detection System Enhancement",
        description: "Improve our existing fraud detection system to reduce false positives by 40% while maintaining 99.9% accuracy. The solution should process transactions in real-time and adapt to new fraud patterns.",
        skills: ["Machine Learning", "Cybersecurity", "Data Science", "SQL"],
        reward: "$18,500",
        deadline: "21 days left",
        difficulty: "intermediate",
        featured: true
    },
    {
        id: 4,
        company: {
            name: "HealthTech Labs",
            type: "Healthcare • Public",
            logo: "HL",
            category: "health"
        },
        title: "Medical Image Analysis for Early Cancer Detection",
        description: "Create a deep learning model to analyze medical images and identify potential cancer markers with 95% accuracy. The system should integrate with hospital PACS systems and provide detailed diagnostic reports.",
        skills: ["Deep Learning", "Computer Vision", "Medical Imaging", "TensorFlow"],
        reward: "$35,000",
        deadline: "60 days left",
        difficulty: "expert",
        featured: true
    },
    {
        id: 5,
        company: {
            name: "EduPlatform",
            type: "EdTech • Series C",
            logo: "EP",
            category: "tech"
        },
        title: "Personalized Learning Path Generator",
        description: "Build an AI system that creates personalized learning paths for students based on their learning style, progress, and goals. Should adapt in real-time and integrate with existing LMS platforms.",
        skills: ["AI/ML", "Educational Psychology", "JavaScript", "Data Analytics"],
        reward: "$12,000",
        deadline: "35 days left",
        difficulty: "beginner",
        featured: false
    },
    {
        id: 6,
        company: {
            name: "CryptoSecure",
            type: "Blockchain • Startup",
            logo: "CS",
            category: "finance"
        },
        title: "Decentralized Identity Verification Protocol",
        description: "Develop a blockchain-based identity verification system that ensures privacy while meeting KYC requirements. Must be scalable, secure, and compatible with major blockchain networks.",
        skills: ["Blockchain", "Cryptography", "Smart Contracts", "Security"],
        reward: "$28,000",
        deadline: "50 days left",
        difficulty: "expert",
        featured: false
    }
];

function initializeChallengesModal() {
    createChallengesModal();
    setupChallengesEventListeners();
}

function createChallengesModal() {
    const modalHTML = `
        <div id="challengesModal" class="challenges-modal">
            <div class="challenges-container">
                <div class="challenges-header">
                    <div class="challenges-title-section">
                        <div class="challenges-icon">
                            <i class="fas fa-trophy"></i>
                        </div>
                        <div>
                            <h2 class="challenges-title">Company Challenges</h2>
                            <p class="challenges-subtitle">Solve real world problems from our expertise and earn a chance to get placed</p>
                        </div>
                    </div>
                    <button class="close-challenges-btn" id="closeChallengesBtn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="challenges-body">
                    <div class="challenges-stats">
                        <div class="challenge-stat-card">
                            <div class="stat-number">24</div>
                            <div class="stat-label">Active Challenges</div>
                        </div>
                        <div class="challenge-stat-card">
                            <div class="stat-number">$180K</div>
                            <div class="stat-label">Total Rewards</div>
                        </div>
                        <div class="challenge-stat-card">
                            <div class="stat-number">156</div>
                            <div class="stat-label">Participants</div>
                        </div>
                        <div class="challenge-stat-card">
                            <div class="stat-number">89%</div>
                            <div class="stat-label">Success Rate</div>
                        </div>
                    </div>
                    <div class="challenges-feed" id="challengesFeed">
                        <!-- Challenges will be populated here -->
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    challengesModal = document.getElementById('challengesModal');
    
    populateChallenges();
}

function populateChallenges() {
    const challengesFeed = document.getElementById('challengesFeed');
    
    if (!challengesData || challengesData.length === 0) {
        challengesFeed.innerHTML = `
            <div class="empty-challenges">
                <i class="fas fa-trophy"></i>
                <h3>No Active Challenges</h3>
                <p>Check back soon for new company challenges!</p>
            </div>
        `;
        return;
    }
    
    challengesFeed.innerHTML = challengesData.map(challenge => `
        <div class="challenge-card ${challenge.featured ? 'featured' : ''}" data-challenge-id="${challenge.id}">
            <div class="challenge-difficulty ${challenge.difficulty}">${challenge.difficulty}</div>
            
            <div class="challenge-header">
                <div class="company-info">
                    <div class="company-logo ${challenge.company.category}">
                        ${challenge.company.logo}
                    </div>
                    <h3 class="company-name">${challenge.company.name}</h3>
                    <p class="company-type">${challenge.company.type}</p>
                    <h4 class="challenge-title">${challenge.title}</h4>
                </div>
            </div>
            
            <p class="challenge-description">${challenge.description}</p>
            
            <div class="challenge-meta">
                <div class="challenge-reward">
                    <i class="fas fa-coins"></i>
                    ${challenge.reward}
                </div>
                <div class="challenge-deadline">
                    <i class="far fa-clock"></i>
                    ${challenge.deadline}
                </div>
            </div>
            
            <div class="challenge-skills">
                <span class="skills-label">Required Skills:</span>
                <div class="challenge-tags">
                    ${challenge.skills.map(skill => `
                        <span class="challenge-tag ${challenge.featured ? 'featured' : ''}">${skill}</span>
                    `).join('')}
                </div>
            </div>
            
            <div class="challenge-actions">
                <button class="challenge-btn secondary" onclick="viewChallengeDetails(${challenge.id})">
                    <i class="fas fa-info-circle"></i>
                    View Details
                </button>
                <button class="challenge-btn primary" onclick="acceptChallenge(${challenge.id})">
                    <i class="fas fa-rocket"></i>
                    Accept Challenge
                </button>
            </div>
        </div>
    `).join('');
}

function setupChallengesEventListeners() {
    // Close modal listeners
    const closeChallengesBtn = document.getElementById('closeChallengesBtn');
    if (closeChallengesBtn) {
        closeChallengesBtn.addEventListener('click', closeChallengesModal);
    }
    
    // Close on backdrop click
    if (challengesModal) {
        challengesModal.addEventListener('click', (e) => {
            if (e.target === challengesModal) {
                closeChallengesModal();
            }
        });
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && challengesModal && challengesModal.classList.contains('active')) {
            closeChallengesModal();
        }
    });
}

function openChallengesModal() {
    if (challengesModal) {
        challengesModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Refresh challenges data
        populateChallenges();
        
        // Add animation
        const container = challengesModal.querySelector('.challenges-container');
        container.style.opacity = '0';
        container.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            container.style.transition = 'all 0.3s ease';
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 10);
    }
}

function closeChallengesModal() {
    if (challengesModal) {
        challengesModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function viewChallengeDetails(challengeId) {
    const challenge = challengesData.find(c => c.id === challengeId);
    if (challenge) {
        showNotification(`Viewing details for: ${challenge.title}`, 'info');
        // Here you could open a detailed view modal or navigate to a details page
        console.log('Challenge details:', challenge);
    }
}

function acceptChallenge(challengeId) {
    const challenge = challengesData.find(c => c.id === challengeId);
    if (challenge) {
        showNotification(`Challenge accepted: ${challenge.title}! Check your dashboard for next steps.`, 'success');
        // Here you could handle the challenge acceptance logic
        console.log('Accepted challenge:', challenge);
        
        // Optionally close the modal after acceptance
        setTimeout(() => {
            closeChallengesModal();
        }, 2000);
    }
}

function filterChallengesByDifficulty(difficulty) {
    const challengeCards = document.querySelectorAll('.challenge-card');
    challengeCards.forEach(card => {
        const cardDifficulty = card.querySelector('.challenge-difficulty').textContent.toLowerCase();
        if (difficulty === 'all' || cardDifficulty === difficulty.toLowerCase()) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterChallengesByReward(minReward) {
    const challengeCards = document.querySelectorAll('.challenge-card');
    challengeCards.forEach(card => {
        const rewardText = card.querySelector('.challenge-reward').textContent;
        const reward = parseInt(rewardText.replace(/[^0-9]/g, ''));
        if (reward >= minReward) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeChallengesModal();
});

// Export functions for global access
window.openChallengesModal = openChallengesModal;
window.closeChallengesModal = closeChallengesModal;
window.viewChallengeDetails = viewChallengeDetails;
window.acceptChallenge = acceptChallenge;