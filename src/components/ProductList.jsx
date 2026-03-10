import React from "react";

export default function ProductList({products}){
    return(
        <div className="product-grid">
            {products.map(products => (
                <div key = {products.id} className="product-card">
                    <img src={products.thumbnail} alt={products.title} className="product-img"/>
                    <h4 className="product-title">{products.title}</h4>
                    <p className="product-price">💸{products.price}</p>
                </div>
            ))}
        </div>    
    );
}