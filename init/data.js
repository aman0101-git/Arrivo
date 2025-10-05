const sampleListings = [
  {
    title: "Luxury Mountain Retreat",
    description:
      "Unwind in a secluded mountain cabin with breathtaking panoramic views and a cozy fireplace.",
    image: {
      url:"https://plus.unsplash.com/premium_photo-1733353309577-ebe815f18392?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByZW1pdW0lMjBob3RlbCUyMHJvb21zfGVufDB8fDB8fHww",
      filename:"sample1.jpg"
    },
    price: 5200,
    city: "Mumbai",
    state: "Maharashtra",
  },
  {
    title: "Modern City Loft",
    description:
      "Experience city life in this stylish loft with high ceilings and modern décor.",
    image:{
      url:"https://plus.unsplash.com/premium_photo-1681487479203-464a22302b27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename:"sample2.jpg"
    }, 
    price: 3500,
    city: "Delhi",
    state: "Delhi",
  },
  {
    title: "Rustic Countryside Villa",
    description:
      "Perfect countryside getaway with a private garden and peaceful surroundings.",
    image: {
      url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample3.jpg"
    },
    price: 2800,
    city: "Bangalore",
    state: "Karnataka",
  },
  {
    title: "Charming Parisian Apartment",
    description:
      "Romantic apartment in the heart of Paris, with views of the Eiffel Tower.",
    image: {
      url: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWwlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample4.jpg"
    },
    price: 3100,
    city: "Chennai",
    state: "Tamil Nadu",
  },
  {
    title: "Luxury Desert Glamping",
    description:
      "Stay under the stars in a luxurious desert tent with modern amenities.",
    image: {
      url: "https://images.unsplash.com/photo-1725962479542-1be0a6b0d444?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWwlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample5.jpg"
    },
    price: 2700,
    city: "Hyderabad",
    state: "Telangana",
  },
  {
    title: "Oceanfront Luxury Villa",
    description:
      "Wake up to sound of waves in this spacious villa with private pool.",
    image: {
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWwlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample6.jpg"
    },
    price: 5000,
    city: "Ahmedabad",
    state: "Gujarat",
  },
  {
    title: "Scandinavian Cabin Retreat",
    description:
      "Minimalist wooden cabin surrounded by pine forests and peaceful lakes.",
    image: {
      url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdGVsJTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample7.jpg"
    },
    price: 4600,
    city: "Kolkata",
    state: "West Bengal",
  },
  {
    title: "Greek Island Villa",
    description:
      "Traditional whitewashed villa with blue accents and stunning sea views.",
    image: {
      url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvdGVsJTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample8.jpg"
    },
    price: 2800,
    city: "Pune",
    state: "Maharashtra",
  },
  {
    title: "Japanese Ryokan Experience",
    description:
      "Authentic tatami room with onsen access and traditional breakfast.",
    image: {
      url: "https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvdGVsJTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample9.jpg"
    },
    price: 3900,
    city: "Jaipur",
    state: "Rajasthan",
  },
  {
    title: "Luxury Safari Lodge",
    description:
      "Stay in the heart of the savannah with guided safari tours included.",
    image: {
      url: "https://images.unsplash.com/photo-1620633484172-9efeaf685cf4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJlbWl1bSUyMGZsYXQlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample10.jpg"
    },
    price: 4800,
    city: "Lucknow",
    state: "Uttar Pradesh",
  },
  {
    title: "Modern Beach House",
    description:
      "Open-concept beach house with infinity pool overlooking the ocean.",
    image: {
      url: "https://images.unsplash.com/photo-1590490360836-2e3b067c082b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHByZW1pdW0lMjBmbGF0JTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample11.jpg"
    },
    price: 4500,
    city: "Bhopal",
    state: "Madhya Pradesh",
  },
  {
    title: "Chic Scandinavian Loft",
    description:
      "Bright and airy loft with minimalist Scandinavian design elements.",
    image: {
      url: "https://images.unsplash.com/photo-1507038772120-7fff76f79d79?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGhvdGVsJTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample12.jpg"
    },
    price: 2300,
    city: "Ranchi",
    state: "Jharkhand",
  },
  {
    title: "Tropical Rainforest Bungalow",
    description:
      "Eco-friendly bungalow surrounded by lush greenery and exotic wildlife.",
    image: {
      url: "https://images.unsplash.com/photo-1515362778563-6a8d0e44bc0b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsJTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample13.jpg"
    },
    price: 3400,
    city: "Thiruvananthapuram",
    state: "Kerala",
  },
  {
    title: "Historic Castle Stay",
    description:
      "Live like royalty in this fully restored medieval castle with modern comforts.",
    image: {
      url: "https://images.unsplash.com/photo-1704428382583-c9c7c1e55d94?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByZW1pdW0lMjBmbGF0JTIwcm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample14.jpg"
    },
    price: 6000,
    city: "Patna",
    state: "Bihar",
  },
  {
    title: "Rooftop Penthouse Suite",
    description:
      "Exclusive penthouse with private rooftop terrace and skyline views.",
    image: {
      url: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample15.jpg"
    },
    price: 4200,
    city: "Guwahati",
    state: "Assam",
  },
  {
    title: "Luxury Ski Chalet",
    description:
      "Perfect winter escape with private hot tub and direct ski slope access.",
    image: {
      url: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample16.jpg"
    },
    price: 3700,
    city: "Raipur",
    state: "Chhattisgarh",
  },
  {
    title: "Desert Adobe Home",
    description:
      "Beautiful desert home with adobe walls and stunning sunset views.",
    image: {
      url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJvb21zfGVufDB8fDB8fHww",
      filename: "sample17.jpg"
    },
    price: 3500,
    city: "Panaji",
    state: "Goa",
  },
  {
    title: "Island Overwater Bungalow",
    description:
      "Private bungalow directly over turquoise waters with glass floor panels.",
    image: {
      url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cm9vbXN8ZW58MHx8MHx8fDA%3D",
      filename: "sample18.jpg"
    },
    price: 3000,
    city: "Bhubaneswar",
    state: "Odisha",
  },
  {
    title: "Urban Minimalist Apartment",
    description:
      "Sleek and modern apartment perfect for business travelers and solo adventurers.",
    image: {
      url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG90ZWwlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample19.jpg"
    },
    price: 5200,
    city: "Shillong",
    state: "Meghalaya",
  },
  {
    title: "Bohemian Artist Loft",
    description:
      "Colorful and artistic loft filled with unique décor and cozy vibes.",
    image: {
      url: "https://images.unsplash.com/photo-1656789280583-c5bebda7ca1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJlbWl1bSUyMGZsYXQlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D",
      filename: "sample20.jpg"
    },
    price: 2400,
    city: "Dehradun",
    state: "Uttarakhand",
  },
];

module.exports = { data: sampleListings };