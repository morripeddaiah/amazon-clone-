import { useState } from "react";
import { applyCoupon } from "../services/couponService";

function Coupons() {

  const [code, setCode] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);

  const handleApply = async () => {

    try {

      const data = await applyCoupon(code, amount);

      setResult(data);

    } catch (error) {

      alert(error.response?.data?.message || "Invalid Coupon");

    }

  };

  return (

    <div style={{ maxWidth: "500px", margin: "40px auto" }}>

      <h1>Apply Coupon</h1>

      <input
        type="text"
        placeholder="Coupon Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Order Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button onClick={handleApply}>
        Apply Coupon
      </button>

      {result && (

        <div style={{ marginTop: "20px" }}>

          <h3>Discount : ₹{result.discount}</h3>

          <h2>Final Amount : ₹{result.finalAmount}</h2>

        </div>

      )}

    </div>

  );

}

export default Coupons;
