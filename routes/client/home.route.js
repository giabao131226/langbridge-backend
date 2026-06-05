
const express = require("express");
const router = express.Router();
const controller = require("../../controller/client/home.controller")

router.get("/",controller.home)
router.post("/sign-up",controller.signUp)
router.post("/sign-in",controller.signIn)
router.get("/test-history/:id",controller.GetTestHistory)
router.get("/test-history/detail/:idAccount/:idTest",controller.GetTestHistoryDetail);
router.get("/test-history/a/:idAccount",controller.GetHistoryA)
module.exports = router;

