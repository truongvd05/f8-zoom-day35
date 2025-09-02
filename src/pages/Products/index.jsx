import React, { useState, useEffect } from "react";

import style from './Products.module.scss';

function Products() {
    const [product, setProduct] = useState(null);
    const [selectedItem, setSelectedItemItem] = useState(null);
    useEffect(() => {
        fetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=12"
        )
            .then((res) => res.json())
            .then((data) => {
                setProduct(data);
            });
    }, []);
    const handleClick = (item) => {
        setSelectedItemItem(item);
    };
    const closeOverlay = (e) => {
        setSelectedItemItem(null);
    };
    return (
        <div className={style["product-list"]}>
            {product ? (
                product.map((item) => (
                    <div key={item.id} className={style['product-item']}>
                        <h2 className={style["product-title"]}>
                            {item.title}
                        </h2>
                        <p>
                            {item.body.split(" ").length > 100
                                ? item.body
                                        .split(" ")
                                        .slice(0, 100)
                                        .join(" ") + "..."
                                : item.body}
                        </p>
                        <button
                            onClick={() => handleClick(item)}
                            className={style["product-btn"]}
                        >
                            Xem chi tiết
                        </button>
                    </div>
                ))
            ) : (
                <div className={style.container}>
                    <span style={{ "--delay": "0s" }}>L</span>
                    <span style={{ "--delay": "0.2s" }}>O</span>
                    <span style={{ "--delay": "0.4s" }}>A</span>
                    <span style={{ "--delay": "0.6s" }}>D</span>
                    <span style={{ "--delay": "0.8s" }}>E</span>
                    <span style={{ "--delay": "1s" }}>R</span>
                </div>
            )}
            {selectedItem && (
                <div
                    className={style['wrap-overlay']}
                    onClick={closeOverlay}
                >
                    <div
                        className={style['product-overlay']}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className={style['overlay-title']}>
                            {selectedItem.title}
                        </h2>
                        <p>{selectedItem.body}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Products;