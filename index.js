require("dotenv").config();

const express = require("express");
const connectDatabase = require("./Database/connection");
// const dns = require("node:dns");

// // Workaround for Atlas SRV DNS lookup failing (querySrv ECONNREFUSED) on some networks.
// dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

const PORT = process.env.PORT;

app.get("/home", (req, res) => {
  return res.json({ message: "hii" });
});

app.get("/", (req, res) => {
  return res.json({ message: "hii" });
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`server is running at ${PORT}`);
  });
});
