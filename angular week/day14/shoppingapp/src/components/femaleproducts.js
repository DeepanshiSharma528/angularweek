// components/femaleproducts.js
import React from 'react';
import './products.css'; // Assuming you have a CSS file for styling

function FemaleProducts({ products }) {
  return (
    <section className="product-section">
      <h2 className="section-heading">Women's Collection</h2>
      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.pId}>
                <td>{p.pId}</td>
                <td>{p.pName}</td>
                <td>₹{p.pPrice}</td>
                <td className={p.pIsInStock ? 'in-stock' : 'out-stock'}>
                  {p.pIsInStock ? 'In Stock' : 'Out of Stock'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default FemaleProducts;