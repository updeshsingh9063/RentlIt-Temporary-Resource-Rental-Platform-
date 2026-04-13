require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Socket.io connection
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  
  socket.on('join', (room) => {
    socket.join(room);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Pass io to routes
app.set('io', io);

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/rental_platform')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;

// Root & Health Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Rental Platform API is active',
    health: `http://localhost:${PORT}/api/health`
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    jwt_secret_loaded: !!process.env.JWT_SECRET,
    db_connected: mongoose.connection.readyState === 1,
    port: PORT,
    time: new Date().toISOString()
  });
});

// Auth Route
app.use('/api/auth', require('./routes/auth'));
// Item Route
app.use('/api/items', require('./routes/items'));
// Booking Route
app.use('/api/bookings', require('./routes/bookings'));
// Chat Route
app.use('/api/chat', require('./routes/chat'));

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
