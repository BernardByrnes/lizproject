const mongoose = require("mongoose");
require("dotenv").config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const db = mongoose.connection.db;
    const collection = db.collection("chickrequestforms");

    const indexes = await collection.indexes();
    const emailIndex = indexes.find((i) => i.key && i.key.email === 1);
    if (emailIndex) {
      console.log("Dropping legacy email index:", emailIndex.name);
      await collection.dropIndex(emailIndex.name);
      console.log("Dropped.");
    } else {
      console.log("No legacy email index found.");
    }

    await mongoose.disconnect();
    console.log("Done.");
    process.exit(0);
  } catch (e) {
    console.error("Error:", e);
    process.exit(1);
  }
})();
