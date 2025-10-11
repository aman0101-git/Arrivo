const Listing= require("../models/listing.js");
const {listingSchema}= require("../schema.js");

module.exports.index= async (req,res)=>{
   let { city } = req.query;
   let filter = {};
   if (city && city.trim() !== "") {
       filter.city = { $regex: new RegExp(city, "i") };
   }
   const allListings = await Listing.find(filter);
   res.render("listings/index.ejs", { allListings, city });
};

module.exports.renderNewForm= async (req, res)=>{
    res.render("listings/new.ejs")
};

module.exports.showListing= (async (req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id)
    .populate({path:"reviews",populate:{path:"author",}})
    .populate("owner");
    if(!listing){
        req.flash("error","Sorry, Listing is not exist!");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
});

module.exports.createListing= async (req,res,next)=>{
    let url, filename;
    if (req.file) {
        url = req.file.path;
        filename = req.file.filename;
    } else {
        url = "https://images.unsplash.com/photo-1721522281545-fad32dd5107a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJlbWl1bSUyMGZsYXQlMjByb29tc3xlbnwwfHwwfHx8MA%3D%3D";
        filename = "default.jpg";
    }
    req.body.listing.image = { url, filename };
    // Geocode city/state to get lat/lng
    let lat = null, lng = null;
    try {
        const city = req.body.listing.city;
        const state = req.body.listing.state;
        if (city && state) {
            const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
            const query = encodeURIComponent(`${city}, ${state}, India`);
            const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
            const geoRes = await fetch(geoUrl, { headers: { 'User-Agent': 'arrivo-app/1.0' } });
            const geoData = await geoRes.json();
            if (geoData && geoData.length > 0) {
                lat = parseFloat(geoData[0].lat);
                lng = parseFloat(geoData[0].lon);
            }
        }
    } catch (err) {
        console.log('Geocoding error:', err);
    }
    req.body.listing.location = { lat, lng };
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success", "You Created a new Listing!");
    res.redirect("/listings");
};

module.exports.renderEditForm= async (req, res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    if(!listing){
        req.flash("error","Sorry, Listing is not exist!");
        res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl= originalImageUrl.replace("/upload", "/upload/h_200,w_200"); 
    res.render("listings/edit.ejs",{listing, originalImageUrl});
};

module.exports.updateListing= async(req,res)=>{
    let {id}= req.params;
    let listing = await Listing.findById(id);
    let updateData = { ...req.body.listing };

    // If image is a string (from edit form), convert to object
    if (typeof updateData.image === "string" && updateData.image.trim() !== "") {
        updateData.image = {
            url: updateData.image,
            filename: "default.jpg"
        };
    } else if (typeof updateData.image === "string" && updateData.image.trim() === "") {
        // If image field is empty, keep the existing image
        updateData.image = listing.image;
    }

    // If a new file is uploaded, use it
    if (req.file) {
        updateData.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }

    await Listing.findByIdAndUpdate(id, updateData);
    req.flash("success","Your Listing is Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing= async (req, res)=>{
    let {id}= req.params;
    let deletedListing= await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Your Listing is Deleted!");
    res.redirect("/listings");
};