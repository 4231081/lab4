import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import ProductCard from "../../Cards/ProductCard";

export default function Category() {
          const { category } = useParams();
          const [categoryProducts, setCategoryProducts] = useState([]);

          useEffect(() => {
                    async function GetCategoryProducts() {
                              let { data } = await axios.get(
                                        `https://dummyjson.com/products/category/${category}`
                              );
                              setCategoryProducts(data.products);
                    }
                    GetCategoryProducts();
          }, [category]);

          return (
                    <div>
                              <h2 className="text-xl font-bold mb-4">{category}</h2>
                              <div className="grid grid-cols-3 gap-4">
                                        {categoryProducts.map((product) => (
                                                  <ProductCard key={product.id} product={product} />
                                        ))}
                              </div>
                    </div>
          );
}
