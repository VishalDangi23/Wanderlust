const express = require('express');
const router = express.Router();
const Listing = require('../models/listing.js');
const wrapAsync = require("../utils/wrapAsync.js");
const { loggedIn, isOwner, validateListing, } = require('../middleware.js');
const listingContoller = require("../controllers/listings.js");
const multer = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  //index route
  .get(wrapAsync(listingContoller.index))
  //post route to add new listing(create route) 
  .post(
    loggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingContoller.createListing));


//form to create new listing
router.get("/new", loggedIn, listingContoller.newListing);

router
  .route("/:id")
  //show a listing
  .get(wrapAsync(listingContoller.showListing))
  //put route to update listing 
  .put(loggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingContoller.updateListing))
  //delete
  .delete(loggedIn, isOwner, wrapAsync(listingContoller.deleteListing));

//render edit form
router.get("/:id/edit", loggedIn, isOwner, wrapAsync(listingContoller.renderEditForm));

module.exports = router;