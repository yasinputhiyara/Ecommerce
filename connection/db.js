const mongoose = require("mongoose");

const connect = mongoose.connect(process.env.MONGODB_URI, {
  dbName: process.env.MONGODB_DB_NAME || "ecommerce",
});

connect
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log("Database cannot Connect", err);
  });
