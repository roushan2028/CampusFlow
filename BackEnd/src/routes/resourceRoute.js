const express = require("express");

const router = express.Router();

const {
  createResource,
  getAllResource,
  updateResource,
  deleteResource
} = require("../controllers/resourceController.js");
const allowRoles = require("../middlewares/roleMiddlewares");
const authMiddlewares = require("../middlewares/authMiddlewares.js");

router.post(
  "/createresource",
  authMiddlewares,
  allowRoles("admin"),
  createResource,
);

router.get("/getresources", authMiddlewares, getAllResource);

router.put("/:id", authMiddlewares, allowRoles("admin"), updateResource);

router.delete("/:id",authMiddlewares, allowRoles("admin"), deleteResource);

module.exports = router;
