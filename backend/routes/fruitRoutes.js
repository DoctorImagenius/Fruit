const express = require("express");
const router = express.Router();
const { getFruits } = require("../controllers/fruitController");

router.get("/fruit", getFruits);

module.exports = router;