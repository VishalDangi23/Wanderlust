const express=require('express');
const router=express.Router({mergeParams:true});
const Review=require('../models/review.js');
const Listing=require('../models/listing.js');
const wrapAsync=require("../utils/wrapAsync.js");
const { loggedIn,validateReview, isReviewAuthor } = require('../middleware.js');
const reviewController=require("../controllers/reviews.js");


//Reviews
//post review route
router.post("/",loggedIn,validateReview,wrapAsync(reviewController.createReview));

//delete review route
router.delete("/:r_id",loggedIn,isReviewAuthor,wrapAsync(reviewController.deleteReview));

module.exports=router;