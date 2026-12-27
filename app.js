if (process.env.NODE_ENV != "production") {
  require('dotenv').config();
}

const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require("method-override");

const dbUrl = process.env.ATLASDB_URL;   //mongobd atlas ,cloud storage 
const MONGO_URL = "mongodb://127.0.0.1:27017/Wonderlust";

const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const path = require('path');
const session = require("express-session");

const MongoStore = require('connect-mongo').default; //session info stores

const flash = require("connect-flash");
const passport = require("passport");
const User = require("./models/user.js");
const LocalStrategy = require("passport-local");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));
app.engine('ejs', ejsMate);

const store = MongoStore.create({
  mongoUrl: dbUrl,    //session info stores in the mongo atlas
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600, //1day in sec
});

store.on("error", () => {
  console.log("ERROR IN MONGO SESSION STORE", err);
})

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true
  }
}

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate())); //?
passport.serializeUser(User.serializeUser()); //?
passport.deserializeUser(User.deserializeUser()); //?

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.curUser = req.user;
  next();
})

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const usersRouter = require("./routes/user.js");

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", usersRouter);

main().then((res) => {
  console.log("database connected successfully");
}).catch((err) => {
  console.log(err);
})

async function main() {
  await mongoose.connect(dbUrl);
}

mongoose.connection.on("connected", () => {
  console.log("MongoDB Connected");
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB Disconnected");
});

mongoose.connection.on("error", (err) => {
  console.log("MongoDB Error:", err);
});


//err handing for wrong url
app.all("/{*splat}", (req, res, next) => {
  next(new ExpressError(404, "page not found!!"));
})

//error handling middleware
app.use((err, req, res, next) => {
  console.log(err);
  let { status = 500, message = "Something went wrong" } = err;
  res.status(status).render("listings/error.ejs", { err });
})

app.listen(8080, () => {
  console.log("app is listening to port 8080");
})


// app.get("/demouser",async(req,res)=>{
//     const fakeUser=new User({
//         email:"student@gmail.com",
//         username:"delta-student"
//     })

//     let registeredUser=await User.register(fakeUser,"helloworld");
//     res.send(registeredUser);
// })