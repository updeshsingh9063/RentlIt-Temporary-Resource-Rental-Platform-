const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Item = require('../models/Item');
const { auth } = require('../middleware/auth');

// @route   POST api/bookings
// @desc    Create a booking
router.post('/', auth, async (req, res) => {
  try {
    const { itemId, startDate, endDate, totalPrice } = req.body;
    console.log('--- BOOKING TRANSMISSION RECEIVED ---');
    console.log('Payload:', { itemId, startDate, endDate, totalPrice });
    
    // Check if item exists
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    // Simple overlap check (can be improved)
    const existingBooking = await Booking.findOne({
      item: itemId,
      status: 'confirmed',
      $or: [
        { startDate: { $lte: endDate, $gte: startDate } },
        { endDate: { $lte: endDate, $gte: startDate } }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'Item is already booked for these dates' });
    }

    const booking = new Booking({
      item: itemId,
      renter: req.user.id,
      owner: item.owner,
      startDate,
      endDate,
      totalPrice
    });

    await booking.save();
    console.log('Booking saved successfully:', booking._id);
    
    // Notify owner via socket (if connected)
    const io = req.app.get('io');
    io.to(item.owner.toString()).emit('new_booking', {
      message: `New booking request for ${item.name}`,
      bookingId: booking._id
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET api/bookings/my-rentals
router.get('/my-rentals', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ renter: req.user.id }).populate('item').populate('owner', 'name email');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET api/bookings/my-listings
router.get('/my-listings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ owner: req.user.id }).populate('item').populate('renter', 'name email');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
