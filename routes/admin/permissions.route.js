const express = require("express");
const router = express.Router();
const controller = require("../../controller/admin/phanquyen.controller")

router.get("/",controller.index);
router.patch("/update",controller.update);

module.exports = router;
