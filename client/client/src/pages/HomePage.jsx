import { useState } from "react";
import { useNavigate } from "react-router-dom";

const products = [
  { id: 1, name: "Sneakers 👟", price: 1999 },
  { id: 2, name: "Watch ⌚", price: 1499 },
  { id: 3, name: "Sofa 🛋️", price: 7999 },
  { id: 4, name: "Hoodie 🧥", price: 999 },
  { id: 5, name: "Trouser 👖", price: 1299 },
  { id: 6, name: "Side Table 🪑", price: 2499 },
  { id: 7, name: "Aesthetic Lamp 💡", price: 899 },
];

const HomePage = () => {
  const navigate = useNavigate();

  const [cartState, setCartState] = useState({});

  const updateCart = (product, change) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += change;

      if (existing.quantity <= 0) {
        cart = cart.filter((item) => item.id !== product.id);
      }
    } else if (change > 0) {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    const updatedState = {};
    cart.forEach((item) => {
      updatedState[item.id] = item.quantity;
    });

    setCartState(updatedState);
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      
      <h1 className="text-3xl font-bold text-center mb-8 text-pink-600">
        YOUR PINTRESTY STORE
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {products.map((item) => {
          const quantity = cartState[item.id] || 0;

          return (
            <div
              key={item.id}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-gray-600 mt-1">₹{item.price}</p>

              {quantity === 0 ? (
                <button
                  onClick={() => updateCart(item, 1)}
                  className="mt-4 w-full bg-pink-500 text-white py-2 rounded-xl hover:bg-pink-600"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="mt-4 space-y-2">
                  
                  {/* Quantity Controls */}
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => updateCart(item, -1)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span className="font-semibold">{quantity}</span>

                    <button
                      onClick={() => updateCart(item, 1)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Go to Cart */}
                  <button
                    onClick={() => navigate("/cart")}
                    className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600"
                  >
                    Go to Cart
                  </button>

                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomePage;