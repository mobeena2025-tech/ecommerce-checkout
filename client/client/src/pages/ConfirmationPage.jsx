import { useNavigate } from "react-router-dom";

const ConfirmationPage = () => {
  const navigate = useNavigate();

  // Generate random order ID
  const orderId = "ORD" + Math.floor(Math.random() * 1000000);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow text-center w-96">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          Order Placed Successfully!
        </h1>

        <p className="mb-2">Thank you for your purchase 🎉</p>

        <p className="mb-4">
          <strong>Order ID:</strong> {orderId}
        </p>

        <button
          onClick={() => navigate("/orders")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Orders
        </button>
      </div>
    </div>
  );
};

export default ConfirmationPage;