const express = require("express");
const router = express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController= require("../controllers/listing.js");
const multer= require("multer");
const {storage}= require("../cloudConfig.js");
const upload= multer({storage});

router.route("/")
.get(wrapAsync(listingController.index))//index (now supports search)
.post(isLoggedIn,  upload.single("listing[image]"), validateListing,
    wrapAsync(listingController.createListing));//create
 
router.get("/new", isLoggedIn, wrapAsync(listingController.renderNewForm));//New

router.route("/:id")
.get(wrapAsync(listingController.showListing))//show
.put(isLoggedIn,isOwner,upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing))//update
.delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));//delete
 
router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));//Edit

module.exports= router;