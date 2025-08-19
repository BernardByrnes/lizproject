const mongoose = require("mongoose");
require("dotenv").config();
const {
  Youthfarmer,
  Salesagent,
  Broodermanager,
} = require("../models/UserModel");

async function lower(Model, label) {
  const users = await Model.find({});
  let changed = 0;
  for (const u of users) {
    const lower = (u.email || "").toLowerCase();
    if (u.email !== lower) {
      u.email = lower;
      await u.save();
      changed += 1;
    }
  }
  console.log(`${label}: lowercased ${changed}/${users.length}`);
}

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await lower(Youthfarmer, "Youthfarmer");
    await lower(Salesagent, "Salesagent");
    await lower(Broodermanager, "Broodermanager");
    await mongoose.disconnect();
    console.log("Done.");
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
