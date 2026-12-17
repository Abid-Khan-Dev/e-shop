
import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  price: String,
  CategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category",
  },
});

const Product = mongoose.model("Product", ProductSchema);

export default Product;
