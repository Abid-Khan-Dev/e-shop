import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="relative z-40 flex h-[600px] w-[600px] max-w-[90vw] max-h-[85vh] items-center justify-center rounded-xl bg-amber-200 p-4">
      <div className="flex h-[500px] w-[500px] max-w-full max-h-full flex-col items-center justify-center gap-4 rounded-lg bg-green-500 text-white">
        <h2 className="text-3xl font-bold">{product.name}</h2>
        <p className="text-xl">Price: {product.price}</p>
        <p className="text-xl">Category: {product.categoryId?.name}</p>
      </div>
    </div>
  );
};

export default ProductCard;