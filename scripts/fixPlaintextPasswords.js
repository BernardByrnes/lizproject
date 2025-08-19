/*
  One-off maintenance script to hash any plaintext passwords
  for Youthfarmer, Salesagent, and Broodermanager documents.
*/

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const {
  Youthfarmer,
  Salesagent,
  Broodermanager,
} = require("../models/UserModel");

const isHashed = (password) =>
  typeof password === "string" && /^\$2[abxy]?\$\d{2}\$/.test(password);

async function hashPasswordIfNeeded(doc) {
  if (!doc || !doc.password) return false;
  if (isHashed(doc.password)) return false;
  const salt = await bcrypt.genSalt(10);
  doc.password = await bcrypt.hash(doc.password, salt);
  await doc.save();
  return true;
}

async function processCollection(Model, label) {
  const users = await Model.find({});
  let updated = 0;
  for (const user of users) {
    const changed = await hashPasswordIfNeeded(user);
    if (changed) updated += 1;
  }
  console.log(`${label}: updated ${updated}/${users.length}`);
}

async function main() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not set in .env");
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await processCollection(Youthfarmer, "Youthfarmer");
    await processCollection(Salesagent, "Salesagent");
    await processCollection(Broodermanager, "Broodermanager");

    await mongoose.disconnect();
    console.log("Done.");
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

main();
