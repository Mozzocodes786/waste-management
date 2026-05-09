const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

router.post("/login", adminController.loginAdmin);
router.post("/driver-login", adminController.loginDriver);

router.get("/dashboard", adminController.getAdminDashboard);
router.get("/driver-dashboard", adminController.getDriverDashboard);

/* NEW ROUTES */
router.get("/requests", adminController.getRequests);
router.get("/drivers", adminController.getDrivers);

router.get("/add-driver", adminController.getAddDriverPage);
router.post("/add-driver", adminController.addDriver);
router.post("/assign-request/:id", adminController.assignRequest);
router.get("/approve/:id", adminController.approveRequest);

router.get("/reject/:id", adminController.rejectRequest);
router.post("/assign-driver/:id", adminController.assignDriver);
router.post("/complete-request/:id", adminController.completeRequest);

module.exports = router;