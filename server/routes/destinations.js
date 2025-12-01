import express from 'express';
import Destination from '../models/Destination.js';

const router = express.Router();

// Get all destinations
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = {};

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const destinations = await Destination.find(filter);
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single destination
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Seed data
router.post('/seed', async (req, res) => {
  try {
    const sampleDestinations = [
      // -------------------- LESS-KNOWN INDIA PLACES --------------------
      {
        name: "Gurez Valley",
        category: "adventure",
        image: "https://himalayanbird.com/wp-content/uploads/2024/01/1705900032984.jpg",
        rating: 4.9,
        reviews: 412,
        description: "A breathtaking hidden valley in Kashmir known for rivers, mountains and offbeat beauty.",
        location: "Kashmir",
        coordinates: { lat: 34.6441, lng: 74.6710 },
        price: "Free",
        bestTime: "April - September",
        weather: "Cold, 10°C"
      },
      {
        name: "Ziro Valley",
        category: "nature",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
        rating: 4.8,
        reviews: 532,
        description: "A peaceful valley famous for pine hills, rice fields, and Apatani tribes.",
        location: "Arunachal Pradesh",
        coordinates: { lat: 27.5940, lng: 93.8190 },
        price: "$",
        bestTime: "September",
        weather: "Mild, 18°C"
      },
      {
        name: "Majuli Island",
        category: "relaxation",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        rating: 4.7,
        reviews: 368,
        description: "One of the largest river islands in the world known for culture and serenity.",
        location: "Assam",
        coordinates: { lat: 27.0025, lng: 94.2249 },
        price: "Free",
        bestTime: "Winter",
        weather: "Pleasant, 20°C"
      },
      {
        name: "Sandakphu",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=800",
        rating: 4.8,
        reviews: 290,
        description: "A trek offering views of Mt. Everest and Kanchenjunga.",
        location: "West Bengal",
        coordinates: { lat: 27.1038, lng: 88.0183 },
        price: "$$",
        bestTime: "Oct - Nov",
        weather: "Cold, 5°C"
      },
      {
        name: "Dhanushkodi Ghost Town",
        category: "historical",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
        rating: 4.6,
        reviews: 578,
        description: "A mysterious abandoned town surrounded by the sea on both sides.",
        location: "Tamil Nadu",
        coordinates: { lat: 9.2106, lng: 79.3297 },
        price: "Free",
        bestTime: "Morning",
        weather: "Windy, 27°C"
      },
      {
        name: "Auli Meadows",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=800",
        rating: 4.9,
        reviews: 760,
        description: "Ski paradise with stunning snowy landscapes and cable cars.",
        location: "Uttarakhand",
        coordinates: { lat: 30.5286, lng: 79.5685 },
        price: "$$",
        bestTime: "Winter",
        weather: "Snowy, -2°C"
      },
      {
        name: "Tawang Monastery",
        category: "historical",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
        rating: 4.8,
        reviews: 633,
        description: "India’s largest monastery surrounded by beautiful mountains.",
        location: "Arunachal Pradesh",
        coordinates: { lat: 27.5860, lng: 91.8687 },
        price: "Free",
        bestTime: "Winter",
        weather: "Cold, 8°C"
      },
      {
        name: "Chitkul Village",
        category: "relaxation",
        image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
        rating: 4.9,
        reviews: 547,
        description: "India’s last inhabited village near Indo-Tibet border.",
        location: "Himachal Pradesh",
        coordinates: { lat: 31.3498, lng: 78.4403 },
        price: "Free",
        bestTime: "Summer",
        weather: "Cool, 15°C"
      },
      {
        name: "Mawlynnong Clean Village",
        category: "nature",
        image: "https://images.unsplash.com/photo-1520975698519-59c05e622b07?w=800",
        rating: 4.7,
        reviews: 384,
        description: "Asia’s cleanest village famous for eco-living.",
        location: "Meghalaya",
        coordinates: { lat: 25.2000, lng: 91.9167 },
        price: "Free",
        bestTime: "Monsoon",
        weather: "Rainy, 22°C"
      },
      {
        name: "Araku Valley",
        category: "relaxation",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        rating: 4.6,
        reviews: 476,
        description: "Beautiful coffee plantations, waterfalls, and mountains.",
        location: "Andhra Pradesh",
        coordinates: { lat: 18.3271, lng: 82.8684 },
        price: "Free",
        bestTime: "Winter",
        weather: "Pleasant, 19°C"
      },

      // --- (ADD MORE TO MAKE 30+) ---
      {
        name: "Ponmudi Hills",
        category: "nature",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
        rating: 4.7,
        reviews: 420,
        description: "Golden Peak of Kerala known for misty mountains.",
        location: "Kerala",
        coordinates: { lat: 8.7590, lng: 77.1210 },
        price: "Free",
        bestTime: "Monsoon",
        weather: "Cloudy, 20°C"
      },
      {
        name: "Lonar Crater Lake",
        category: "nature",
        image: "https://images.unsplash.com/photo-1529612700005-e35377bf1415?w=800",
        rating: 4.6,
        reviews: 322,
        description: "A mysterious lake formed by a meteor impact.",
        location: "Maharashtra",
        coordinates: { lat: 19.9856, lng: 76.5205 },
        price: "$",
        bestTime: "Winter",
        weather: "Warm, 23°C"
      },
      {
        name: "Gokarna Beach Caves",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        rating: 4.7,
        reviews: 570,
        description: "Secret caves hidden around serene beaches.",
        location: "Karnataka",
        coordinates: { lat: 14.5500, lng: 74.3167 },
        price: "Free",
        bestTime: "Winter",
        weather: "Sunny, 28°C"
      },
      {
        name: "Hogenakkal Waterfalls",
        category: "nature",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
        rating: 4.7,
        reviews: 499,
        description: "The Niagara of India with coracle boat rides.",
        location: "Tamil Nadu",
        coordinates: { lat: 12.1270, lng: 77.7780 },
        price: "$",
        bestTime: "Monsoon",
        weather: "Humid, 26°C"
      },
      {
        name: "Phugtal Monastery",
        category: "historical",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800",
        rating: 4.9,
        reviews: 245,
        description: "A rare monastery built inside a cave cliff.",
        location: "Ladakh",
        coordinates: { lat: 33.4667, lng: 77.0167 },
        price: "Free",
        bestTime: "Summer",
        weather: "Cold, 12°C"
      },
      {
        name: "Chambal Ravines",
        category: "adventure",
        image: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=800",
        rating: 4.7,
        reviews: 310,
        description: "Dramatic ravines known for safaris and river rides.",
        location: "Madhya Pradesh",
        coordinates: { lat: 26.4930, lng: 78.6050 },
        price: "$",
        bestTime: "Winter",
        weather: "Dry, 22°C"
      }
    ];

    await Destination.deleteMany({});
    await Destination.insertMany(sampleDestinations);

    res.json({ message: 'Sample data seeded successfully with working images' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
