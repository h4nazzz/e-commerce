const express = require("express");
const router = express.Router();
const productControllers = require("../controllers/productControllers");

router.get("/", productControllers.getproducts);
router.get("/:id", productControllers.getproductById);
router.post("/", productControllers.createproduct);
router.put("/:id", productControllers.updateproduct);
router.delete("/:id", productControllers.deleteproduct);

module.exports = router;