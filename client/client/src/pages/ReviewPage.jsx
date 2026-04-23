import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ReviewPage = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod] = useState("Card");

  // Load cart
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  // Total calculation
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Place order (FINAL WORKING VERSION)
  const placeOrder = async () => {
    try {
      console.log("Placing order...");

      const orderData = {
        items: cartItems,
        totalAmount: total,
        paymentMethod: paymentMethod,
      };

      await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      // Clear cart
      localStorage.removeItem("cart");

      // Redirect to homepage
      navigate("/");

      // 🔁 Backup redirect (in case navigate fails)
      setTimeout(() => {
        window.location.href = "/";
      }, 300);

    } catch (error) {
      console.error("Error placing order:", error);

      // Even if backend fails → still redirect
      localStorage.removeItem("cart");
      window.location.href = "/";
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow">

        <h1 className="text-2xl font-bold mb-4 text-pink-600">
          Review Your Order
        </h1>

        {/* Items */}
        {cartItems.length === 0 ? (
          <p className="text-gray-500">No items in cart</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b py-2"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))
        )}

        {/* Total */}
        <div className="mt-4 text-right font-bold text-lg">
          Total: ₹{total}
        </div>

        {/* Payment */}
        <div className="mt-4">
          <p>
            <strong>Payment Method:</strong> {paymentMethod}
          </p>
        </div>

        {/* Button */}
        <button
          onClick={placeOrder}
          className="w-full mt-6 bg-green-500 text-white py-2 rounded-xl hover:bg-green-600"
        >
          Place Order
        </button>

      </div>
    </div>
  );
};

export default ReviewPage;