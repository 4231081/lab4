import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Sidebar() {
          let [categories, setCategories] = useState([]);

          useEffect(() => {
                    async function getCategories() {
                              let { data } = await axios.get("https://dummyjson.com/products/categories");
                              setCategories(data);
                    }
                    getCategories();
          }, []);

          return (
                    <aside
                              style={{
                                        border: "2px solid green",
                                        padding: "16px",
                                        width: "220px",
                                        minHeight: "100vh",
                                        backgroundColor: "#f9f9f9",
                              }}
                    >
                              <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "12px" }}>
                                        Categories
                              </h2>
                              <nav>
                                        <Link
                                                  to="/shop"
                                                  style={{
                                                            display: "block",
                                                            padding: "8px",
                                                            marginBottom: "8px",
                                                            borderRadius: "4px",
                                                            textDecoration: "none",
                                                            color: "#000",
                                                            backgroundColor: "#e6f4ea",
                                                  }}
                                        >
                                                  All
                                        </Link>

                                        {categories.map((cat) => (
                                                  <Link
                                                            key={cat.slug}
                                                            to={`${cat.slug}`}
                                                            style={{
                                                                      display: "block",
                                                                      padding: "8px",
                                                                      marginBottom: "8px",
                                                                      borderRadius: "4px",
                                                                      textDecoration: "none",
                                                                      color: "#000",
                                                                      backgroundColor: "#f0f0f0",
                                                            }}
                                                  >
                                                            {cat.name}
                                                  </Link>
                                        ))}
                              </nav>
                    </aside>
          );
}
