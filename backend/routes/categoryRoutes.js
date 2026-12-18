import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/category", async (req,res)=>{
    const {name} = req.body
    await category.create({name})
    return res.status(200).json({msg:"category created successfully"})
})

router.post("/deleteCategory", async (req,res)=>{
    const {name} = req.body
    await category.findByIdAndDelete({name})
    return res.status(200).json({msg:"category deleted successfully"})
})

router.post("/updatecategory", async (req,res)=>{
    const {name} = req.body
    await category.findByIdAndUpdate({name})
    return res.status(200).json({msg:"category Updated successfully"})
})

router.get("/category", async (req,res)=>{
    const {name} = req.body
    return res.status(200).json({msg:"All category is viewed successfully"})
})

export default router