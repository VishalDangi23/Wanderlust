const express = require('express');
const router = express.Router();
const Listing = require('../models/listing.js');
const wrapAsync = require("../utils/wrapAsync.js");
const { loggedIn, isOwner, validateListing, } = require('../middleware.js');
const listingController = require("../controllers/listings.js");
const multer = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  //index route
  .get(wrapAsync(listingController.index))
  //post route to add new listing(create route) 
  .post(
    loggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing));


//form to create new listing
router.get("/new", loggedIn, listingController.newListing);

router
  .route("/:id")
  //show a listing
  .get(wrapAsync(listingController.showListing))
  //put route to update listing 
  .put(loggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListing))
  //delete
  .delete(loggedIn, isOwner, wrapAsync(listingController.deleteListing));

//render edit form
router.get("/:id/edit", loggedIn, isOwner, wrapAsync(listingController.renderEditForm));
router.get("/Category/:cate", listingController.renderCategory);
module.exports = router;