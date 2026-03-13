const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from current directory
app.use(express.static(__dirname));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route for profile page
app.get('/profile.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'profile.html'));
});

// Route for leaderboard page
app.get('/leaderboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'leaderboard.html'));
});

// Route for challenge session page
app.get('/challenge-session.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'challenge-session.html'));
});

// Route for user session page
app.get('/user-session.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'user-session.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 PeerPro server is running on http://localhost:${PORT}`);
    console.log(`📱 Access your website at:`);
    console.log(`   • Main page: http://localhost:${PORT}/`);
    console.log(`   • Profile: http://localhost:${PORT}/profile.html`);
    console.log(`   • Leaderboard: http://localhost:${PORT}/leaderboard.html`);
});

module.exports = app;