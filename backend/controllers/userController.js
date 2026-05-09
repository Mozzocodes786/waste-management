const bcrypt = require("bcrypt");
const _db = require("../config/db");

/* REGISTER USER */
exports.registerUser = async (req, res) => {
  try {

    const db = _db.getDb();
    const { name, email, password } = req.body;

    const existingUser = await db.collection("users").findOne({ email });

    if (existingUser) {
      return res.send("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      role: "user"
    });

    res.redirect("/login");

  } catch (err) {
    console.log(err);
  }
};

/* LOGIN USER */
exports.loginUser = async (req, res) => {
  try {

    const db = _db.getDb();
    const { email, password } = req.body;

    const user = await db.collection("users").findOne({ email });

    if (!user) {
      return res.send("Invalid email or password");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.send("Invalid email or password");
    }

    req.session.userId = user._id;

    res.redirect("/user/dashboard");

  } catch (err) {
    console.log(err);
  }
};

/* USER DASHBOARD */
exports.getUserDashboard = async (req, res) => {

  const db = _db.getDb();

  const requests = await db.collection("requests").find().toArray();

  res.render("userDashboard", { requests });

};

/* CREATE REQUEST */
exports.createRequest = async (req, res) => {

  try {

    const db = _db.getDb();

    const { address, request_type } = req.body;

    await db.collection("requests").insertOne({
      address,
      request_type,
      status: "pending",
      createdAt: new Date()
    });

    res.redirect("/user/dashboard");

  } catch (err) {

    console.log(err);

  }

};

/* LOGOUT */
exports.logoutUser = (req, res) => {

  req.session.destroy();

  res.redirect("/");

};