const User=require('../models/user.js');

module.exports.renderSignup=(req,res)=>{
    res.render("users/signup.ejs");
}

module.exports.signupUser=async (req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser=new User({email,username});

        const registeredUser=await User.register(newUser,password);
        //auto login after signup
        req.login(registeredUser,(err)=>{//login user
            if(err){
                return next(err);
            }
            req.flash("success","Welcome to Wanderlust!");
            res.redirect("/listings");
        })
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderLogin=(req,res)=>{
    res.render("users/login.ejs");
}

module.exports.loginUser=async(req,res)=>{
    req.flash("success","Welcome back to Wanderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logoutRoute=(req,res,next)=>{
    req.logout((err)=>{ //logout user
        if(err){
            return next(err);
        }
        req.flash("success","You logged out!");
        res.redirect("/listings");
    })
}