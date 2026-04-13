const mongoose = require('mongoose');
const User = require('./models/User');
const Item = require('./models/Item');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/rental_platform');
    
    // Clear existing
    await User.deleteMany({});
    await Item.deleteMany({});

    // Create a demo owner
    const owner = new User({
      name: 'Sarah Wilson',
      email: 'owner@example.com',
      password: 'password123',
      role: 'owner',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      ratings: { average: 4.9, count: 12 }
    });
    await owner.save();

    const items = [
      {
        name: 'Professional Impact Drill (18V)',
        description: 'Heavy duty impact drill with extra battery pack and charger. Perfect for masonry and wood work.',
        category: 'Tools',
        condition: 'excellent',
        pricePerDay: 25,
        location: { city: 'New York' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'DJI Mavic Air 2 Drone Bundle',
        description: 'Capture stunning 4K 60fps video. Comes with 3 batteries, carrying case, and ND filters.',
        category: 'Gadgets',
        condition: 'new',
        pricePerDay: 45,
        location: { city: 'Los Angeles' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Outdoor Cinema Projector',
        description: '3500 Lumens brightness, includes 100-inch foldable screen. HDMI & Wireless connection.',
        category: 'Party',
        condition: 'good',
        pricePerDay: 30,
        location: { city: 'Chicago' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1535016120720-40c646bebbfc?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Mountain Bike - Trek Marlin 7',
        description: 'Aggressive trail bike with hydraulic disc brakes. Size Large. Helmet and pump included.',
        category: 'Sports',
        condition: 'excellent',
        pricePerDay: 35,
        location: { city: 'Denver' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Sony A7III Mirrorless Camera',
        description: 'The ultimate tool for photographers and videographers. 24.2 MP full-frame sensor. Includes 24-70mm lens.',
        category: 'Gadgets',
        condition: 'new',
        pricePerDay: 60,
        location: { city: 'New York' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Bernina 770 QE Sewing Machine',
        description: 'A high-end sewing and quilting machine. Precise stitch control and large workspace.',
        category: 'Appliances',
        condition: 'excellent',
        pricePerDay: 40,
        location: { city: 'Seattle' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Segway Ninebot G30P Max',
        description: 'High-performance electric scooter with a range of up to 40 miles. Speed up to 18.6 mph.',
        category: 'Sports',
        condition: 'good',
        pricePerDay: 20,
        location: { city: 'San Francisco' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1601613143521-00e93294378f?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'KitchenAid Artisan Stand Mixer',
        description: 'The iconic mixer with a 5-quart stainless steel bowl. Perfect for bakers. Includes various attachments.',
        category: 'Appliances',
        condition: 'excellent',
        pricePerDay: 15,
        location: { city: 'Boston' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1594908900066-3f4733f0fd9f?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Telescope - Celestron NexStar',
        description: 'Explore the universe with this computer-automated telescope. Easy setup and high magnification.',
        category: 'Gadgets',
        condition: 'new',
        pricePerDay: 50,
        location: { city: 'Austin' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1516331138075-f3ad15d6ff01?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Industrial Generator (5500W)',
        description: 'Powerful portable generator. Ideal for construction sites or as a home backup during outages.',
        category: 'Equipment',
        condition: 'good',
        pricePerDay: 55,
        location: { city: 'Dallas' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1590486803833-ffc91b44b608?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Inflatable Party Bounce House',
        description: 'Commercial-grade bounce house for kids celebrations. Easy to inflate and deflate. Safety netting included.',
        category: 'Party',
        condition: 'excellent',
        pricePerDay: 80,
        location: { city: 'Miami' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800']
      },
      {
        name: 'Pro Scuba Diving Kit',
        description: 'Full set including BCD, regulator, and computer. Size Medium. Requires certification verification.',
        category: 'Sports',
        condition: 'excellent',
        pricePerDay: 75,
        location: { city: 'San Diego' },
        owner: owner._id,
        images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800']
      }
    ];

    await Item.insertMany(items);
    console.log('Database seeded successfully with 12 items!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
