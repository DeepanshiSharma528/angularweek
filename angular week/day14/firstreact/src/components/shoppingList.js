function Products() {
  const products = [
    { id: 1, name: 'Apple', price: 1.2 },
    { id: 2, name: 'Banana', price: 0.5 },
    { id: 3, name: 'Cherry', price: 2.0 },
    { id: 4, name: 'Date', price: 3.0 },
    { id: 5, name: 'Elderberry', price: 1.5 }
  ];

  return (
    <div className="Products">
      <h1>Product List</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "50%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price ($)</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;