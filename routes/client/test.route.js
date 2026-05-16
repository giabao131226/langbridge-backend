const express = require("express")
const router = express.Router();
const controller = require("../../controller/client/test.controller")

router.get("/",controller.getExam);
router.get("/get-test/:id",controller.getTest);
router.post("/submit",controller.SubmitTest);

module.exports = router;