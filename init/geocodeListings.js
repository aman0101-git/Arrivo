// Script to update all listings in DB with coordinates using Nominatim geocoding
const mongoose = require('mongoose');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const Listing = require('../models/listing');
const { data: sampleListings } = require('./data');
require('dotenv').config();

const AtlasDB = process.env.ATLAS_URI;

async function geocode(city, state) {
  // Try city+state+India first
  let query = encodeURIComponent(`${city}, ${state}, India`);
  let url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
  try {
    let res = await fetch(url, { headers: { 'User-Agent': 'arrivo-app/1.0' } });
    let geo = await res.json();
    if (geo && geo.length > 0) {
      return { lat: parseFloat(geo[0].lat), lng: parseFloat(geo[0].lon) };
    }
    // Retry with just city+India
    query = encodeURIComponent(`${city}, India`);
    url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
    res = await fetch(url, { headers: { 'User-Agent': 'arrivo-app/1.0' } });
    geo = await res.json();
    if (geo && geo.length > 0) {
      return { lat: parseFloat(geo[0].lat), lng: parseFloat(geo[0].lon) };
    }
  } catch (err) {
    console.log(`Geocoding failed for ${city}, ${state}:`, err);
  }
  // Manual fallback for known cities
  const manualCoords = {
    'Dehradun': { lat: 30.3256, lng: 78.0437 },
    'Panaji': { lat: 15.4909, lng: 73.8278 },
    'Shillong': { lat: 25.5788, lng: 91.8933 },
    'Ranchi': { lat: 23.3441, lng: 85.3096 },
    'Raipur': { lat: 21.2514, lng: 81.6296 },
    'Bhopal': { lat: 23.2599, lng: 77.4126 },
    'Lucknow': { lat: 26.8467, lng: 80.9462 },
    'Patna': { lat: 25.5941, lng: 85.1376 },
    'Guwahati': { lat: 26.1445, lng: 91.7362 },
    'Thiruvananthapuram': { lat: 8.5241, lng: 76.9366 },
    'Bhubaneswar': { lat: 20.2961, lng: 85.8245 },
    'Jaipur': { lat: 26.9124, lng: 75.7873 },
    'Kolkata': { lat: 22.5726, lng: 88.3639 },
    'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
    'Pune': { lat: 18.5204, lng: 73.8567 },
    'Mumbai': { lat: 19.0760, lng: 72.8777 },
    'Delhi': { lat: 28.7041, lng: 77.1025 },
    'Bangalore': { lat: 12.9716, lng: 77.5946 },
    'Chennai': { lat: 13.0827, lng: 80.2707 },
    'Hyderabad': { lat: 17.3850, lng: 78.4867 },
    'Ranchi': { lat: 23.3441, lng: 85.3096 },
    'Guwahati': { lat: 26.1445, lng: 91.7362 },
    'Panaji': { lat: 15.4909, lng: 73.8278 },
  };
  if (manualCoords[city]) {
    return manualCoords[city];
  }
  return { lat: null, lng: null };
}

async function updateListings() {
  await mongoose.connect(AtlasDB);
  const listings = await Listing.find({});
  for (const listing of listings) {
    if (!listing.location || !listing.location.lat || !listing.location.lng) {
      const { lat, lng } = await geocode(listing.city, listing.state);
      listing.location = { lat, lng };
      await listing.save();
      console.log(`Updated: ${listing.title} (${listing.city}, ${listing.state}) => lat: ${lat}, lng: ${lng}`);
    }
  }
  mongoose.connection.close();
  console.log('All listings updated with coordinates.');
}

// Optionally, seed sampleListings with coordinates before inserting
async function geocodeSampleData() {
  for (const item of sampleListings) {
    const { lat, lng } = await geocode(item.city, item.state);
    item.location = { lat, lng };
    console.log(`Sample: ${item.title} (${item.city}, ${item.state}) => lat: ${lat}, lng: ${lng}`);
  }
  // You can now use sampleListings with location for seeding
}

if (require.main === module) {
  updateListings();
  // To geocode sample data only, run: node geocodeListings.js sample
  // if (process.argv[2] === 'sample') geocodeSampleData();
}
