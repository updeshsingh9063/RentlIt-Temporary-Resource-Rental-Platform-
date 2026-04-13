const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Advanced Neural Chat with Database Integration
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: "Message is required" });

    const lowerMsg = message.toLowerCase();
    let reply = "I'm not sure about that. Try asking about our booking process, insurance, or specific gear like drones or cameras!";

    // Logic for greetings
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi ') || lowerMsg === 'hi' || lowerMsg.includes('hey')) {
      reply = "Identity confirmed. I am your RentIt AI assistant. How can I facilitate your sharing experience today?";
    } 
    // Logic for thanks
    else if (lowerMsg.includes('thank') || lowerMsg.includes('thanks')) {
      reply = "Protocol: You're welcome! My primary mission is to assist our partners and maximize resource utilization.";
    }
    // Logic for finding gear (Database Integration)
    else if (lowerMsg.includes('find') || lowerMsg.includes('drone') || lowerMsg.includes('camera') || lowerMsg.includes('tool') || lowerMsg.includes('gadget')) {
      let category = '';
      if (lowerMsg.includes('drone')) category = 'Gadgets';
      if (lowerMsg.includes('tool')) category = 'Tools';
      if (lowerMsg.includes('camera')) category = 'Gadgets';
      
      const query = category ? { category } : {};
      const items = await Item.find(query).limit(3);
      
      if (items.length > 0) {
        const itemNames = items.map(i => i.name).join(", ");
        reply = `I've analyzed our global inventory. High-performance matches detected: ${itemNames}. You can find these in the marketplace Command Center.`;
      } else {
        reply = "I've scanned the inventory but no direct matches were found. Try searching for broader categories in the Marketplace.";
      }
    }
    // Logic for insurance/safety
    else if (lowerMsg.includes('insurance') || lowerMsg.includes('protection') || lowerMsg.includes('safety') || lowerMsg.includes('damage')) {
      reply = "RentIt is secured with our $1,000 Safety Guarantee. Owners and renters are both protected under our encrypted rental protocol.";
    } 
    // Logic for booking process
    else if (lowerMsg.includes('book') || lowerMsg.includes('rent') || lowerMsg.includes('how to')) {
      reply = "To RentIt: 1. Select a resource. 2. Define your duration. 3. Initiate the transmission. The owner will verify your request within 24 hours.";
    }
    // Logic for becoming a partner
    else if (lowerMsg.includes('partner') || lowerMsg.includes('lend') || lowerMsg.includes('earn')) {
      reply = "Becoming a partner turns your gear into an asset. You can initiate an Identity Upgrade directly from your Dashboard or list a new item.";
    }
    // Logic for helping with commands
    else if (lowerMsg.includes('help')) {
      reply = "I am optimized for: \n1. Resource discovery\n2. Safety Protocols\n3. Booking guidance\n4. Identity Upgrades\nWhat shall we process first?";
    }
    // Logic for goodbye
    else if (lowerMsg.includes('bye') || lowerMsg.includes('goodbye')) {
      reply = "Transmission ending. I remain on standby for your next requirement.";
    }

    // Simulate Neural Processing Delay
    setTimeout(() => {
      res.json({ reply });
    }, 1200);

  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ message: "Neural link failure. Ensure the backend engine is operational." });
  }
});

module.exports = router;
