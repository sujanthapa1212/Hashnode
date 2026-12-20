const mongoose = require("mongoose");

const connectDatabase = async () => {
  const DATASOURCE_URL = process.env.DATASOURCE_URL;

  try {
    mongoose.connect(DATASOURCE_URL);
    console.log("database is connected!");
  } catch (error) {
    console.log(`fail to connect database: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDatabase;