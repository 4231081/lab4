import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
          const { id } = useParams();
          const [product, setProduct] = useState(null);

          useEffect(() => {
                    async function getProduct() {
                              try {
                                        const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
                                        setProduct(data);
                              } catch (err) {
                                        console.error("Error fetching product:", err);
                              }
                    }
                    getProduct();
          }, [id]);

          if (!product) {
                    return <div>Loading...</div>; 
          }

          return (
                    <div className="p-5">
                              <h1 className="text-2xl font-bold mb-3">{product.title}</h1>
                              <img
                                        src={product.thumbnail}
                                        alt={product.title}
                                        className="w-80 h-80 object-cover mb-4"
                              />
                              <p className="text-gray-700 mb-2">{product.description}</p>
                              <p className="font-semibold text-lg">Price: ${product.price}</p>
                              <p className="text-sm text-gray-500">Brand: {product.brand}</p>
                              <p className="text-sm text-gray-500">Category: {product.category}</p>
                    </div>
          );
}
