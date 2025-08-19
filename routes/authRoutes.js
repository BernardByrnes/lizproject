const express = require("express");
const router = express.Router();
const {
  Youthfarmer,
  Salesagent,
  Broodermanager,
} = require("../models/UserModel");
const passport = require("passport");
const youthfarmerregistrationModel = require("../models/ChickrequestformModel");

// sign Up  route as a youth farmer
router.get("/youthfarmer", (req, res) => {
  res.render("youthfarmer");
});
router.post("/youthfarmer", async (req, res) => {
  try {
    const existingUser = await Youthfarmer.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(500).send("User already exists");
    }

    const newUser = new Youthfarmer(req.body);
    await newUser.save();
    res.redirect("/loginpage");
  } catch (error) {
    console.error(error);
    res.status(500).send("Sorry, You not able to sign up at this time");
  }
});

// sign Up  route as a sales agent
router.get("/salesagent", (req, res) => {
  res.render("salesagent");
});
router.post("/salesagent", async (req, res) => {
  try {
    const existingUser = await Salesagent.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(500).send("User already exists");
    }

    const newUser = new Salesagent(req.body);
    await newUser.save();
    res.redirect("/loginpage");
  } catch (error) {
    console.error(error);
    res.status(500).send("Sorry, You not able to sign up at this time");
  }
});

// Registration route
router.get("/register", (req, res) => {
  res.render("register");
});

router.get("/youthfarmerregistration", (req, res) => {
  res.render("youthfarmerregistration");
});
router.get("/broodermanagerregistration", (req, res) => {
  res.render("broodermanagerregistration");
});

// Brooder Manager registration route
router.post("/broodermanager", async (req, res) => {
  try {
    const existingUser = await Broodermanager.findOne({
      email: req.body.email,
    });
    if (existingUser) {
      return res.status(500).send("User already exists");
    }

    const newUser = new Broodermanager(req.body);
    await newUser.save();
    res.redirect("/loginpage");
  } catch (error) {
    console.error(error);
    res.status(500).send("Sorry, You not able to sign up at this time");
  }
});

// Logout route
router.get("/logout", (req, res) => {
  // Logic to handle logout
  res.redirect("/loginpage");
});
router.get("/addloginpage", (req, res) => {
  res.render("loginpage");
});

module.exports = router;
// This code defines routes for user authentication, including login and registration.
// It uses Express.js to handle HTTP requests and MongoDB models to interact with the database.const SalesagentModel = require("../models/SalesagentModel");
