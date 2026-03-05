var express = require("express");
var router = express.Router();
var { createCustomer } = require("../controller/customer.controller")

router.post("/insert", createCustomer);

module.exports = router;