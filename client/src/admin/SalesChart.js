import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function SalesChart({ orders }) {
  const monthlySales = {};

  orders.forEach((order) => {
    const month = new Date(order.createdAt).toLocaleString("default", {
      month: "short",
    });

    monthlySales[month] =
      (monthlySales[month] || 0) + order.total;
  });

  const data = Object.keys(monthlySales).map((month) => ({
    month,
    sales: monthlySales[month],
  }));

  return (
    <div
      style={{
        width: "100%",
        height: 400,
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "30px",
      }}
    >
      <h2>Monthly Sales</h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="sales" fill="#ff9900" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;
