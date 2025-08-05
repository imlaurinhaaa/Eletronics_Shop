'use client';
import React from 'react';
import { useState, useEffect } from 'react';
import { productsData } from '../data/products.js';
import styles from './page.module.css';
import Header from '../components/Header/Header.jsx';
import ProductCard from '../components/ProductCard/ProductCard.jsx';

export default function HomePage() {
      const [products, setProducts] = useState([]);
      const [productCount, setProductCount] = useState(0);
  
      useEffect(() => {
          setProducts(productsData);
      }, []);
  
      useEffect(() => {
          setProductCount(products.length);
      }, [products]);

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.products}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>
    </div>
  );
}
