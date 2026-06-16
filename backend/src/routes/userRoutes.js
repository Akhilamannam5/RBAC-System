const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
    getProfile,
    getDashboardStats,
    getUsers,
    deleteUser,
    updateUser
} = require("../controllers/authController");


// ======================
// PROFILE
// ======================

router.get(
    "/profile",
    authMiddleware,
    getProfile
);


// ======================
// DASHBOARD STATS
// ======================

router.get(
    "/dashboard/stats",
    authMiddleware,
    getDashboardStats
);


// ======================
// GET ALL USERS
// ======================

router.get(
    "/",
    authMiddleware,
    getUsers
);


// ======================
// UPDATE USER
// ======================

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware([1]),
    updateUser
);


// ======================
// DELETE USER
// ======================

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware([1]),
    deleteUser
);


// ======================
// ADMIN PAGE
// ======================

router.get(
    "/admin",
    authMiddleware,
    roleMiddleware([1]),
    (req, res) => {

        res.json({
            message: "Welcome Admin"
        });

    }
);


// ======================
// INSTRUCTOR PAGE
// ======================

router.get(
    "/instructor",
    authMiddleware,
    roleMiddleware([2]),
    (req, res) => {

        res.json({
            message: "Welcome Instructor"
        });

    }
);


// ======================
// STUDENT PAGE
// ======================

router.get(
    "/student",
    authMiddleware,
    roleMiddleware([3]),
    (req, res) => {

        res.json({
            message: "Welcome Student"
        });

    }
);

module.exports = router;