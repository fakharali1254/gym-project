const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files (images, etc.) from the 'public' directory
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));
app.use(express.static(path.join(__dirname, 'public')));

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/weightlifting', (req, res) => {
    res.sendFile(path.join(__dirname, 'weightlifting.html'));
});

app.get('/cardio', (req, res) => {
    res.sendFile(path.join(__dirname, 'cardio.html'));
});

app.get('/yoga', (req, res) => {
    res.sendFile(path.join(__dirname, 'yoga.html'));
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});