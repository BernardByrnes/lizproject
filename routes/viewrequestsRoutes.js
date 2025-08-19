const express = require("express");
const router = express.Router();
const { Youthfarmer } = require("../models/UserModel");
const Chickrequestform = require("../models/ChickrequestformModel");

router.get("/viewrequests/:farmerId", async (req, res) => {
  try {
    const farmerId = req.params.farmerId;
    const farmer = await Youthfarmer.findById(farmerId);
    if (!farmer) return res.status(404).send("Farmer not found.");

    const requests = await Chickrequestform.find({ farmerId }).sort({
      createdAt: -1,
    });
    res.render("viewrequests", { requests, userId: farmerId });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
