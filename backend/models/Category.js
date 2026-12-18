


import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  name: String,
});

const Category = mongoose.model("Category", ProductSchema);

export default Category;
