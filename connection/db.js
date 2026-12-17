const mongoose = require("mongoose");

const connect = mongoose.connect(process.env.MONGODB_URI);

connect
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log("Database cannot Connect", err);
  });
