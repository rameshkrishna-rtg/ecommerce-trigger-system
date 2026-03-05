var express = require("express");
var router = express.Router();

var { insertProduct } = require("../controller/product.controller")

router.post("/insert", insertProduct);

module.exports = router;