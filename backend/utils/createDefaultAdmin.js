const bcrypt = require("bcrypt");
const _db = require("../config/db");

async function createDefaultAdmin() {
  const db = _db.getDb();

  const existingAdmin = await db.collection("admins").findOne({
    email: "admin@gmail.com"
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("123456", 10);

    await db.collection("admins").insertOne({
      name: "Main Admin",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Default Admin Created");
  } else {
    console.log("Admin already exists");
  }
}

module.exports = createDefaultAdmin;