import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get('https://dummyjson.com/products', {
        signal: controller.signal,
        timeout: 10000,
      })
      .then((response) => {
        const items = Array.isArray(response?.data?.products)
          ? response.data.products
          : [];
        setProducts(items);
      })
      .catch((error) => {
        if (axios.isCancel?.(error) || error?.code === 'ERR_CANCELED') {
          return;
        }
        setProducts([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <ProductsContext.Provider value={{ products, loading }}>
      {children}
    </ProductsContext.Provider>
  );
};