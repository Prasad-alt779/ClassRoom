const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const appps = require("./routes/app.js");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
const passport = require("passport");
const LocalStrategy = require("passport-local");
//const router = require("./routes/app.js");

const sessionOptions = { secret: "mysupersecretstring", resave: false, saveUninitialized: true };
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.get("/register", (req, res) => {
    let { name = "No options" } = req.query;
    req.session.name = name;
    req.flash("sucess", "user registed succesfully!");
    console.log(req.session.name);
    res.redirect("/hello");
})
app.get("/hello", (req, res) => {
    res.locals.messages = req.flash("sucess");
})

app.get("/register", (req, res) => {
    let { name = "No options" } = req.query;
    req.session.name = name;
    req.flash("sucess", "user registed succesfully!");
    console.log(req.session.name);
    res.redirect("/hello");
})
app.get("/hello", (req, res) => {
    res.locals.messages = req.flash("sucess");
})

app.listen(8080, () => {
    console.log("server is listening to 8080");
});