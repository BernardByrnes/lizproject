const express = require("express");
const router = express.Router();
const chickrequestform = require("../models/ChickrequestformModel"); // your requests model

function requireManagerOrSales(req, res, next) {
  if (!req.session || !req.session.userType)
    return res.status(403).send("Forbidden");
  const t = req.session.userType;
  if (t !== "broodermanager" && t !== "salesagent")
    return res.status(403).send("Forbidden");
  next();
}

async function renderReport(req, res) {
  try {
    const requests = await chickrequestform
      .find()
      .populate("farmerId", "fullname");

    const requestsWithNames = requests.map((r) => ({
      _id: r._id,
      farmerName: r.farmerId.fullname,
      chicktype: r.chicktype,
      quantity: r.quantity,
      dateoforder: r.dateoforder,
      preferreddeliverydate: r.preferreddeliverydate,
      status: r.status,
    }));

    res.render("viewReport", { requests: requestsWithNames });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading report");
  }
}

// GET: View Report / Statistics (Manager and Sales Agent)
router.get("/viewreport", requireManagerOrSales, renderReport);
router.get("/viewreport/:id", requireManagerOrSales, renderReport);

module.exports = router;
