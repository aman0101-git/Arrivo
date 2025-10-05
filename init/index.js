const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

require("dotenv").config({ path: "../.env" });
const ATLAS_URI = process.env.ATLAS_URI;

if (!ATLAS_URI) {
  console.error("ERROR: ATLAS_URI is undefined. Check your .env file and environment variables.");
  process.exit(1);
}

main()
  .then(() => console.log("Connected to Atlas DB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(ATLAS_URI);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "68e2464a15033562c5f2945d",
  }));
  await Listing.insertMany(initData.data);
  console.log("Data was initialized");
};

initDB();