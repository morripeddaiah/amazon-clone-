import { useEffect, useState } from "react";
import {
  getProducts,
  deleteProduct,
} from "../services/productService";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Manage Products</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>
                <img
                  src={product.image}
                  alt={product.title}
                  width="80"
                />
              </td>

              <td>{product.title}</td>

              <td>₹{product.price}</td>

              <td>{product.stock}</td>

              <td>{product.category}</td>

              <td>{product.rating}</td>

              <td>
                <Link to={`/admin/edit-product/${product._id}`}>
                  <button>Edit</button>
                </Link>

                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
