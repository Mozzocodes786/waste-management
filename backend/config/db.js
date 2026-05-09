const { MongoClient } = require("mongodb");

let _db;

const connectToServer = async () => {
  try {
    const client = await MongoClient.connect("mongodb://127.0.0.1:27017");
    _db = client.db("waste_management");
    console.log(" MongoDB Connected");
  } catch (err) {
    console.log(" MongoDB Connection Error:", err);
  }
};

const getDb = () => _db;

module.exports = { connectToServer, getDb };
