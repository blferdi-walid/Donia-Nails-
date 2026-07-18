const express = require("express");
const auth = require("../auth/midelware");

const {
  getHistoryByUserId,
  getAllHistoryAppointment,
} = require("../controllers/history.controller");
const router = express.Router();

router.get("/", getAllHistoryAppointment);
router.get("/:id", getHistoryByUserId);

module.exports = router;
