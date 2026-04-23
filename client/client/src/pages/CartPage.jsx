import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const updateQuantity = (id, change) => {
    let updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + change }
        : item
    );

    updatedCart = updatedCart.filter((item) => item.quantity > 0);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-pink-50 p-6">

      <h1 className="text-2xl font-bold mb-6 text-pink-600">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center mt-20 text-gray-500">
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 mb-4 rounded-2xl shadow-md flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold">{item.name}</h2>
                <p className="text-gray-500">₹{item.price}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="px-3 py-1 bg-gray-200 rounded-lg"
                >
                  -
                </button>

                <span className="font-semibold">{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="px-3 py-1 bg-gray-200 rounded-lg"
                >
                  +
                </button>
              </div>
            </div>
          ))}

          {/* Total + Button */}
          <div className="mt-6 text-right">
            <h2 className="text-xl font-bold mb-3">
              Total: ₹{total}
            </h2>

            <button
              onClick={() => navigate("/address")}
              className="bg-pink-500 text-white px-6 py-2 rounded-xl hover:bg-pink-600"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;