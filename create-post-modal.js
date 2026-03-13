// Create Post Modal JavaScript

let createPostModal = null;
let selectedTags = [];

// Initialize Create Post Modal
function initializeCreatePostModal() {
    createCreatePostModal();
    setupCreatePostEventListeners();
}

// Create the modal HTML structure
function createCreatePostModal() {
    const modalHTML = `
        <div id="createPostModal" class="create-post-modal">
            <div class="create-post-container">
                <div class="create-post-header">
                    <div>
                        <h2 class="create-post-title">Create Learning Request</h2>
                        <p class="create-post-subtitle">Share what you'd like to learn and offer points to attract mentors</p>
                    </div>
                    <button class="close-post-btn" onclick="closeCreatePostModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="create-post-body">
                    <div class="post-section">
                        <h3 class="section-title">Request Details</h3>
                        <p class="section-description">Provide clear details about what you're looking to learn. The more specific you are, the better matches you'll get.</p>
                        
                        <div class="post-input-group">
                            <label class="post-label">Title</label>
                            <input type="text" class="post-input" id="postTitle" placeholder="e.g., React Hooks and State Management Help" maxlength="100">
                            <div class="character-counter" id="titleCounter">0/100</div>
                        </div>
                        
                        <div class="post-input-group">
                            <label class="post-label">Description</label>
                            <textarea class="post-input post-textarea" id="postDescription" placeholder="Describe what you're struggling with, what you'd like to learn, and any specific areas you need help with..." maxlength="1000"></textarea>
                            <div class="character-counter" id="descriptionCounter">0/1000</div>
                        </div>
                    </div>
                    
                    <div class="post-section">
                        <h3 class="section-title">Tags</h3>
                        <div class="tags-container">
                            <div class="tag-input-container">
                                <input type="text" class="post-input tag-input" id="tagInput" placeholder="Add a tag (e.g., React, Python, Beginner)">
                                <button class="add-tag-btn" onclick="addTag()">Add</button>
                            </div>
                            <div class="tags-list" id="tagsList"></div>
                            <div class="tag-helper">Add up to 5 tags to help mentors find your request. Press Enter or click Add.</div>
                        </div>
                    </div>
                    
                    <div class="post-section">
                        <div class="points-container">
                            <div class="points-header">
                                <i class="fas fa-star points-icon"></i>
                                <h4 class="points-title">Points Offered</h4>
                            </div>
                            <div class="points-input-container">
                                <input type="number" class="post-input points-input" id="pointsInput" value="200" min="50" max="1000" step="10">
                                <span class="points-currency">points</span>
                                <input type="range" class="points-slider" id="pointsSlider" min="50" max="1000" value="200" step="10">
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="post-actions">
                    <button class="post-cancel-btn" onclick="closeCreatePostModal()">Cancel</button>
                    <button class="post-submit-btn" id="postSubmitBtn" onclick="submitPost()">
                        <i class="fas fa-paper-plane"></i>
                        Post Request
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if it exists
    const existingModal = document.getElementById('createPostModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    createPostModal = document.getElementById('createPostModal');
}

// Setup event listeners for the modal
function setupCreatePostEventListeners() {
    // Title input character counter
    const titleInput = document.getElementById('postTitle');
    const titleCounter = document.getElementById('titleCounter');
    
    titleInput.addEventListener('input', (e) => {
        const length = e.target.value.length;
        titleCounter.textContent = `${length}/100`;
        updateCharacterCounter(titleCounter, length, 100);
    });
    
    // Description input character counter
    const descriptionInput = document.getElementById('postDescription');
    const descriptionCounter = document.getElementById('descriptionCounter');
    
    descriptionInput.addEventListener('input', (e) => {
        const length = e.target.value.length;
        descriptionCounter.textContent = `${length}/1000`;
        updateCharacterCounter(descriptionCounter, length, 1000);
    });
    
    // Tag input enter key
    const tagInput = document.getElementById('tagInput');
    tagInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    });
    
    // Points slider and input sync
    const pointsInput = document.getElementById('pointsInput');
    const pointsSlider = document.getElementById('pointsSlider');
    
    pointsSlider.addEventListener('input', (e) => {
        pointsInput.value = e.target.value;
    });
    
    pointsInput.addEventListener('input', (e) => {
        pointsSlider.value = e.target.value;
        
        // Ensure value is within bounds
        if (e.target.value < 50) e.target.value = 50;
        if (e.target.value > 1000) e.target.value = 1000;
    });
    
    // Close modal on overlay click
    createPostModal.addEventListener('click', (e) => {
        if (e.target === createPostModal) {
            closeCreatePostModal();
        }
    });
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && createPostModal.classList.contains('active')) {
            closeCreatePostModal();
        }
    });
}

// Update character counter styling
function updateCharacterCounter(counter, current, max) {
    counter.classList.remove('warning', 'error');
    
    if (current > max * 0.9) {
        counter.classList.add('error');
    } else if (current > max * 0.8) {
        counter.classList.add('warning');
    }
}

// Open create post modal
function openCreatePostModal() {
    if (!createPostModal) {
        initializeCreatePostModal();
    }
    
    createPostModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus on title input
    setTimeout(() => {
        document.getElementById('postTitle').focus();
    }, 300);
}

// Close create post modal
function closeCreatePostModal() {
    if (createPostModal) {
        createPostModal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset form after animation
        setTimeout(() => {
            resetCreatePostForm();
        }, 300);
    }
}

// Reset the form
function resetCreatePostForm() {
    document.getElementById('postTitle').value = '';
    document.getElementById('postDescription').value = '';
    document.getElementById('tagInput').value = '';
    document.getElementById('pointsInput').value = '200';
    document.getElementById('pointsSlider').value = '200';
    
    selectedTags = [];
    updateTagsList();
    
    // Reset counters
    document.getElementById('titleCounter').textContent = '0/100';
    document.getElementById('descriptionCounter').textContent = '0/1000';
    document.getElementById('titleCounter').className = 'character-counter';
    document.getElementById('descriptionCounter').className = 'character-counter';
    
    // Reset submit button
    const submitBtn = document.getElementById('postSubmitBtn');
    submitBtn.classList.remove('loading', 'success');
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Request';
    submitBtn.disabled = false;
}

// Add tag function
function addTag() {
    const tagInput = document.getElementById('tagInput');
    const tag = tagInput.value.trim();
    
    if (!tag) return;
    
    if (selectedTags.length >= 5) {
        showNotification('Maximum 5 tags allowed', 'error');
        return;
    }
    
    if (selectedTags.includes(tag.toLowerCase())) {
        showNotification('Tag already added', 'error');
        return;
    }
    
    selectedTags.push(tag.toLowerCase());
    tagInput.value = '';
    updateTagsList();
}

// Remove tag function
function removeTag(index) {
    selectedTags.splice(index, 1);
    updateTagsList();
}

// Update tags list display
function updateTagsList() {
    const tagsList = document.getElementById('tagsList');
    
    if (selectedTags.length === 0) {
        tagsList.innerHTML = '';
        return;
    }
    
    tagsList.innerHTML = selectedTags
        .map((tag, index) => `
            <div class="tag-item">
                ${tag}
                <button class="remove-tag-btn" onclick="removeTag(${index})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `)
        .join('');
}

// Submit post function
function submitPost() {
    const title = document.getElementById('postTitle').value.trim();
    const description = document.getElementById('postDescription').value.trim();
    const points = parseInt(document.getElementById('pointsInput').value);
    
    // Validation
    if (!title) {
        showNotification('Please enter a title', 'error');
        return;
    }
    
    if (!description) {
        showNotification('Please enter a description', 'error');
        return;
    }
    
    if (selectedTags.length === 0) {
        showNotification('Please add at least one tag', 'error');
        return;
    }
    
    if (points < 50 || points > 1000) {
        showNotification('Points must be between 50 and 1000', 'error');
        return;
    }
    
    // Start loading state
    const submitBtn = document.getElementById('postSubmitBtn');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Success state
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Posted Successfully!';
        
        // Show success notification
        showNotification('Your learning request has been posted successfully!', 'success');
        
        // Close modal after delay
        setTimeout(() => {
            closeCreatePostModal();
            
            // Add the new post to the feed (simulate)
            addNewPostToFeed({
                title,
                description,
                tags: selectedTags,
                points,
                author: 'John Doe',
                date: new Date().toLocaleDateString()
            });
        }, 2000);
        
    }, 2000);
}

// Add new post to feed (simulation)
function addNewPostToFeed(postData) {
    const feedContent = document.querySelector('.feed-content');
    
    if (feedContent) {
        const postHTML = `
            <div class="post-card new-post">
                <div class="post-header">
                    <div class="user-info">
                        <div class="user-avatar small">J</div>
                        <div class="user-details">
                            <span class="user-name">${postData.author}</span>
                            <span class="post-date">${postData.date}</span>
                        </div>
                    </div>
                    <div class="post-actions">
                        <button class="action-btn secondary">Open</button>
                        <div class="points-info">
                            <i class="fas fa-star"></i>
                            <span>${postData.points} pts</span>
                        </div>
                    </div>
                </div>

                <div class="post-content">
                    <h4 style="color: #1e293b; margin-bottom: 8px;">${postData.title}</h4>
                    <p>${postData.description}</p>
                    
                    <div class="post-tags">
                        ${postData.tags.map(tag => `<span class="skill-tag small">${tag}</span>`).join('')}
                    </div>
                </div>

                <div class="post-footer">
                    <button class="action-btn secondary">Decline</button>
                    <button class="action-btn primary">Accept & Mentor</button>
                </div>
            </div>
        `;
        
        feedContent.insertAdjacentHTML('afterbegin', postHTML);
        
        // Add animation to new post
        const newPost = feedContent.querySelector('.new-post');
        newPost.style.transform = 'translateY(-20px)';
        newPost.style.opacity = '0';
        
        setTimeout(() => {
            newPost.style.transition = 'all 0.5s ease-out';
            newPost.style.transform = 'translateY(0)';
            newPost.style.opacity = '1';
        }, 100);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCreatePostModal();
});

// Export functions
window.CreatePostModal = {
    openCreatePostModal,
    closeCreatePostModal,
    addTag,
    removeTag,
    submitPost
};