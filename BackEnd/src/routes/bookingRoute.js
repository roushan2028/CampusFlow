const express = require("express");
const authMiddlewares = require("../middlewares/authMiddlewares.js");

const router = express.Router();

const { validateBooking } = require("../middlewares/validateBooking.js");

const { createBooking, getMyBookings, getAllBookings, updateBookingStatus } = require("../controllers/bookingController.js");

const allowRoles = require("../middlewares/roleMiddlewares.js");
const allowedRoles = require("../middlewares/roleMiddlewares.js");


router.post(
    "/",
    authMiddlewares,
    allowRoles("student"),
    validateBooking,
    createBooking
);

router.get(
    "/getmybookings",
    authMiddlewares,
    allowRoles("student"),
    getMyBookings
);

router.get(
    "/getallbookings",
    authMiddlewares,
    allowRoles("admin"),
    getAllBookings
)

router.patch(
    "/:id",
    authMiddlewares,
    allowedRoles("admin"),
    updateBookingStatus
)


// router.post("/resources", authMiddlewares, allowRoles("admin"), createResource);

module.exports = router;
