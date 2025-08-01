const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());


const trips = [
  { id: 1, imageUrl: "/images/Burj_khalifa.jpg", title: "Burj Khalifa", location: "Dubai", pay: "₹50,000" },
  { id: 2, imageUrl: "/images/San_miguel.jpg", title: "San Miguel", location: "Italy", pay: "₹70,000" },
  { id: 3, imageUrl: "/images/Kyoto_temple.jpg", title: "Kyoto Temple", location: "Japan", pay: "₹1,00,000" },
  { id: 4, imageUrl: "/images/Taj_mahal.jpg", title: "Taj Mahal", location: "Agra", pay: "₹25,000" },
  { id: 5, imageUrl: "/images/Eiffel_tower.jpg", title: "Eiffel Tower", location: "Paris", pay: "₹1,25,000" }
];


app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'gosolo_homepage.html')));
app.get('/registration', (req, res) => res.sendFile(path.join(__dirname, 'public', 'gosolo1.html')));
app.get('/profile', (req, res) => res.sendFile(path.join(__dirname, 'public', 'gosolo2.html')));
app.get('/trips', (req, res) => res.sendFile(path.join(__dirname, 'public', 'gosolo_trips.html')));
app.get('/book', (req, res) => res.sendFile(path.join(__dirname, 'public', 'book.html')));

// API routes
app.get('/api/trips', (req, res) => {
  res.json(trips);
});

app.post('/api/book', (req, res) => {
  console.log('New booking received:', req.body);
  res.json({ message: "Your booking has been received!" });
});

// Start server
app.listen(3000, () => console.log('✅ Server running on http://localhost:3000'));
