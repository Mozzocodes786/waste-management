const express = require("express");
const session = require("express-session");
const path = require("path");

const { connectToServer } = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const createDefaultAdmin = require("./utils/createDefaultAdmin");
const app = express();
connectToServer(async () => {
  await createDefaultAdmin();
});

connectToServer();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "waste_management_secret_key",
    resave: false,
    saveUninitialized: false,
  })
);

/* VIEW ENGINE */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../frontend/views"));

/* STATIC FILES */
app.use(express.static(path.join(__dirname, "../frontend/public")));

/* ROUTES */
app.get("/", (req, res) => res.render("index"));
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));
app.get("/contact", (req, res) => res.render("contact"));

app.get("/report-bug", (req, res) => res.render("reportBug"));

app.get("/request-form", (req, res) => res.render("requestForm"));
/* REQUEST FORM PAGE */
app.get("/request-form", (req, res) => {
  res.render("requestForm");
});
app.get("/admin-login", (req, res) => res.render("adminLogin"));
app.get("/driver-login", (req, res) => res.render("driverLogin"));
app.get("/request-form", (req, res) => res.render("requestForm"));

app.use("/user", userRoutes);
app.use("/admin", adminRoutes);

app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000")
);
