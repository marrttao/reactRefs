import React, { useState } from 'react';

export default function DreamShop() {
  const initialProducts = [
    { id: 1, name: 'Ноутбук', price: 25000, inStock: true },
    { id: 2, name: 'Смартфон', price: 15000, inStock: false },
    { id: 3, name: 'Навушники', price: 2000, inStock: true }
  ];

  const [products] = useState(initialProducts);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  if (!Array.isArray(products) || products.length === 0) {
    return <p>Наразі немає товарів</p>;
  }

  const inStockCount = products.filter(p => p.inStock).length;

  const displayed = products
    .filter(p => (showOnlyAvailable ? p.inStock : true))
    .slice()
    .sort((a, b) => a.price - b.price);

  return (
    <div>
      <button onClick={() => setShowOnlyAvailable(prev => !prev)}>
        {showOnlyAvailable ? 'Показати всі товари' : 'Показати тільки товари в наявності'}
      </button>
      <table>
        <thead>
          <tr>
            <th>Назва</th>
            <th>Ціна</th>
            <th>В наявності</th>
          </tr>
        </thead>
        <tbody>
          {displayed.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.inStock ? item.price : 'Немає в наявності'}</td>
              <td>{item.inStock ? 'Так' : 'Ні'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {inStockCount === 0 ? (
          <span style={{ color: 'red' }}>Склад порожній</span>
        ) : (
          <span>Товарів у наявності: {inStockCount}</span>
        )}
      </div>
    </div>
  );
}
