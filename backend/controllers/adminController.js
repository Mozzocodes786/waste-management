const bcrypt = require("bcrypt");
const _db = require("../config/db");

/* ADMIN LOGIN */
exports.loginAdmin = async (req, res) => {
  try {
    const db = _db.getDb();
    const { email, password } = req.body;

    console.log("Entered Email:", email);
    console.log("Entered Password:", password);

    const admin = await db.collection("admins").findOne({ email });

    console.log("Admin from DB:", admin);

    if (!admin) {
      return res.send("Invalid admin credentials");
    }

    const match = await bcrypt.compare(password, admin.password);

    console.log("Password match result:", match);

    if (!match) {
      return res.send("Invalid admin credentials");
    }

    req.session.adminId = admin._id;

    res.redirect("/admin/dashboard");

  } catch (err) {
    console.log(err);
    res.send("Admin login error");
  }
};


/* DRIVER LOGIN */
exports.loginDriver = async (req, res) => {
  try {
    const db = _db.getDb();
    const { email } = req.body;

    const driver = await db.collection("drivers").findOne({ email });
    if (!driver) return res.send("Invalid driver credentials");

    req.session.driverId = driver._id;

    res.redirect("/admin/driver-dashboard");

  } catch (err) {
    console.log(err);
    res.send("Driver login error");
  }
};

/* ADMIN DASHBOARD */
const { ObjectId } = require("mongodb");

exports.getAdminDashboard = async (req, res) => {
  try {

    const db = _db.getDb();

    const users = await db.collection("users").countDocuments();
    const drivers = await db.collection("drivers").countDocuments();

    const requests = await db.collection("requests").find().toArray();

    const completedRequests = await db.collection("requests")
      .find({ status: "completed" })
      .toArray();

    const driversList = await db.collection("drivers").find().toArray();

    const pendingCount = requests.filter(r => r.status === "pending").length;
    const approvedCount = requests.filter(r => r.status === "approved").length;
    const assignedCount = requests.filter(r => r.status === "assigned").length;
    const completedCount = requests.filter(r => r.status === "completed").length;

    res.render("adminDashboard", {
      users,
      drivers,
      requests,
      completedRequests,
      driversList,
      pendingCount,
      approvedCount,
      assignedCount,
      completedCount
    });

  } catch (err) {

    console.log(err);
    res.send("Admin dashboard error");

  }
};
/* ===============================
   SHOW ALL REQUESTS
================================ */

exports.getRequests = async (req, res) => {

  try {

    const db = _db.getDb();

    const requests = await db.collection("requests").find().toArray();

    res.render("requests", { requests });

  } catch (err) {

    console.log(err);

  }

};



/* ===============================
   SHOW DRIVERS
================================ */

exports.getDrivers = async (req, res) => {

  try {

    const db = _db.getDb();

    const drivers = await db.collection("drivers").find().toArray();

    res.render("drivers", { drivers });

  } catch (err) {

    console.log(err);

  }

};



/* DRIVER DASHBOARD */
exports.getDriverDashboard = async (req, res) => {

  try {

    const db = _db.getDb();

    const assigned = await db.collection("requests")
      .find({ status: "assigned" })
      .toArray();

    const completed = await db.collection("requests")
      .find({ status: "completed" })
      .toArray();

    res.render("driverDashboard", {
      requests: assigned,
      completedCount: completed.length
    });

  } catch (err) {

    console.log(err);

  }

};
/* ===============================
   SHOW ADD DRIVER PAGE
================================ */

exports.getAddDriverPage = (req, res) => {

  res.render("addDriver");

};


/* ===============================
   ADD DRIVER TO DATABASE
================================ */

exports.addDriver = async (req, res) => {

  try {

    const db = _db.getDb();

    const { name, email } = req.body;

    await db.collection("drivers").insertOne({
      name,
      email
    });

    res.redirect("/admin/drivers");

  } catch (err) {

    console.log(err);

  }

};
exports.assignRequest = async (req, res) => {

  try {

    const db = _db.getDb();

    const { ObjectId } = require("mongodb");

    const requestId = req.params.id;

    await db.collection("requests").updateOne(
      { _id: new ObjectId(requestId) },
      { $set: { status: "assigned" } }
    );

    res.redirect("/admin/driver-dashboard");

  } catch (err) {

    console.log(err);
    res.send("Error assigning request");

  }

};


/* APPROVE REQUEST */

exports.approveRequest = async (req, res) => {

  try {

    const db = _db.getDb();

    const requestId = req.params.id;

    await db.collection("requests").updateOne(
      { _id: new ObjectId(requestId) },
      { $set: { status: "approved" } }
    );

    res.redirect("/admin/dashboard");

  } catch (err) {

    console.log(err);
    res.send("Error approving request");

  }

};



/* REJECT REQUEST */

exports.rejectRequest = async (req, res) => {

  try {

    const db = _db.getDb();

    const requestId = req.params.id;

    await db.collection("requests").updateOne(
      { _id: new ObjectId(requestId) },
      { $set: { status: "rejected" } }
    );

    res.redirect("/admin/dashboard");

  } catch (err) {

    console.log(err);
    res.send("Error rejecting request");

  }

};


/* ASSIGN DRIVER TO REQUEST */
exports.assignDriver = async (req, res) => {
  try {

    const db = _db.getDb();

    const requestId = req.params.id;
    const driverId = req.body.driverId;

    await db.collection("requests").updateOne(
      { _id: new ObjectId(requestId) },
      {
        $set: {
          driverId: driverId,
          status: "assigned"
        }
      }
    );

    res.redirect("/admin/dashboard");

  } catch (err) {

    console.log(err);
    res.send("Error assigning driver");

  }
};
exports.completeRequest = async (req, res) => {

  try {

    const db = _db.getDb();
    const { ObjectId } = require("mongodb");

    await db.collection("requests").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { status: "completed" } }
    );

    res.redirect("/admin/driver-dashboard");

  } catch (err) {

    console.log(err);

  }

};

exports.completeRequest = async (req, res) => {

  try {

    const db = _db.getDb();

    const requestId = req.params.id;

    await db.collection("requests").updateOne(
      { _id: new ObjectId(requestId) },
      {
        $set: {
          status: "completed"
        }
      }
    );

    res.redirect("/admin/driver-dashboard");

  } catch (err) {

    console.log(err);

  }

};