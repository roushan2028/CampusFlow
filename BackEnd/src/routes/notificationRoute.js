const { getAllNotification, markNotificationAsRead, markAllRead, getUnreadNotificationCount } = require("../controllers/NotificationController");
const authMiddlewares = require("../middlewares/authMiddlewares");

const express = require("express");

const router = express.Router();



router.get("/getallnot",authMiddlewares,getAllNotification);

router.patch("/markasread/:id",authMiddlewares,markNotificationAsRead)

router.patch("/markallread",authMiddlewares,markAllRead)

router.get("/unread",authMiddlewares,getUnreadNotificationCount);

module.exports = router;