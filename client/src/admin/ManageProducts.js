import { useEffect, useState } from "react";
import {
  getProducts,
  deleteProduct,
} from "../services/productService";

function ManageProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const remove = async (id) => {
    if (window.confirm("Delete Product?")) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  return (
    <div className="admin-page">

      <h1>Manage Products</h1>

      <table border="1" width="100%" cellPadding="10">

        <thead>

          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {products.map((product) => (

            <tr key={product._id}>

              <td>
                <img
                  src={product.image}
                  alt={product.title}
                  width="70"
                />
              </td>

              <td>{product.title}</td>

              <td>₹{product.price}</td>

              <td>{product.stock}</td>

              <td>

                <button
                  onClick={() => remove(product._id)}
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

export default ManageProducts;
