import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/data", async (req, res) => {
  const { name, price, category } = req.body;
  await Product.create({
    name,
    price,
    CategoryId: category,
  });
  return res.status(201).json({ msg: "Product  is  create" });
});

router.post("/apiupdata", async (req, res) => {
  const { name, price, _id } = req.body;
  await Product.findByIdAndUpdate(_id, { name, price });
  return res.status(200).json({ msg: "product  is  updata" });
});
router.post("/delete", async (req, res) => {
  const { id } = req.body;
  await Product.findByIdAndDelete(id);
  return res.status(200).json({ msg: "product  is delete" });
});


router.get("/getshow", async (req, res) => {
  const data = await Product.find().populate("CategoryId");
  return res.status(200).json(data);
});


export default router;
