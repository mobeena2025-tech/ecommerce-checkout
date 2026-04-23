import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1
        className="text-xl font-bold text-pink-600 cursor-pointer"
        onClick={() => navigate("/")}
      >
        YOUR PINTRESTY STORE
      </h1>

      {/* Cart Icon */}
      <button
        onClick={() => navigate("/cart")}
        className="text-xl"
      >
        🛒
      </button>

    </div>
  );
};

export default Navbar;