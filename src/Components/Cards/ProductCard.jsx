import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
          return (
                    <div className="border-2 border-gray-700 p-3 rounded">
                              <img
                                        className="w-64 h-64 object-cover"
                                        src={product.thumbnail}
                                        alt={product.title}
                              />
                              <h2 className="text-lg font-bold mt-2">{product.title}</h2>
                              <p className="text-sm text-gray-600">{product.description}</p>

                              <Link
                                        to={`/product/${product.id}`}
                                        className="text-blue-500 underline mt-2 block"
                              >
                                        View Details
                              </Link>
                    </div>
          );
}
