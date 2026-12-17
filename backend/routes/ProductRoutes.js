import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/data", async (req, res) => {
  try {
    const { name, price, category } = req.body;
    await Product.create({ name, price, CategoryId: category || undefined });
    return res.status(201).json({ msg: "Product is created" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: error.message });
  }
});

router.post("/apiupdata", async (req, res) => {
  try {
    const { name, price, category, _id } = req.body;
    await Product.findByIdAndUpdate(_id, {
      name,
      price,
      CategoryId: category || undefined,
    });
    return res.status(200).json({ msg: "Product is updated" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: error.message });
  }
});

router.post("/delete", async (req, res) => {
  try {
    const { id } = req.body;
    await Product.findByIdAndDelete(id);
    return res.status(200).json({ msg: "Product is deleted" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: error.message });
  }
});

router.get("/getshow", async (req, res) => {
  try {
    const data = await Product.find().populate("CategoryId");
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: error.message });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const ref = Product.schema.path("CategoryId").options.ref;
    const data = await Product.db.model(ref).find();
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: error.message });
  }
});

export default router;