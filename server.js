const express = require('express');
const path = require('path');
const app = express();
const port = 3001;

// Serve static files (images, etc.) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Routes for HTML pages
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

app.get('/olympicweightlifters.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'olympicweightlifters.html'));
});

app.get('/olympicweightlifters', (req, res) => {
    res.sendFile(path.join(__dirname, 'olympicweightlifters.html'));
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});