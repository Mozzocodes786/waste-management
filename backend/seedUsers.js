const bcrypt = require("bcrypt");
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";   // your MongoDB URI
const dbName = "waste_management";        // change if your DB name is different

async function seedUsers() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db(dbName);

    const adminPassword = await bcrypt.hash("123456", 10);
    const driverPassword = await bcrypt.hash("123456", 10);

    const admin = {
      name: "Main Admin",
      email: "admin@gmail.com",
      password: adminPassword
    };

    const driver = {
      name: "Driver One",
      email: "driver@gmail.com",
      password: driverPassword
    };

    await db.collection("admins").insertOne(admin);
    await db.collection("drivers").insertOne(driver);

    console.log("Admin and Driver created successfully");

  } catch (err) {
    console.log(err);
  } finally {
    await client.close();
  }
}

seedUsers();