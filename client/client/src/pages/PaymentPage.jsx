import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PaymentPage = () => {
  const navigate = useNavigate();

  const [method, setMethod] = useState("card");

  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input
  const handleChange = (e) => {
    setCardDetails({
      ...cardDetails,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    if (method === "card") {
      if (cardDetails.number.length !== 16)
        newErrors.number = "Card number must be 16 digits";

      if (!cardDetails.expiry)
        newErrors.expiry = "Expiry required";

      if (cardDetails.cvv.length !== 3)
        newErrors.cvv = "CVV must be 3 digits";
    }

    return newErrors;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      navigate("/review");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96"
      >
        <h1 className="text-2xl font-bold mb-4">Payment</h1>

        {/* Payment Method */}
        <div className="mb-4">
          <label className="mr-4">
            <input
              type="radio"
              value="card"
              checked={method === "card"}
              onChange={() => setMethod("card")}
            />
            Card
          </label>

          <label className="mr-4">
            <input
              type="radio"
              value="upi"
              checked={method === "upi"}
              onChange={() => setMethod("upi")}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              value="cod"
              checked={method === "cod"}
              onChange={() => setMethod("cod")}
            />
            COD
          </label>
        </div>

        {/* Card Details */}
        {method === "card" && (
          <>
            <input
              type="text"
              name="number"
              placeholder="Card Number"
              className="w-full p-2 border mb-2"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{errors.number}</p>

            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              className="w-full p-2 border mb-2"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{errors.expiry}</p>

            <input
              type="text"
              name="cvv"
              placeholder="CVV"
              className="w-full p-2 border mb-2"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{errors.cvv}</p>
          </>
        )}

        {/* UPI */}
        {method === "upi" && (
          <p className="mb-4 text-gray-600">
            Enter your UPI ID in next step (simulated)
          </p>
        )}

        {/* COD */}
        {method === "cod" && (
          <p className="mb-4 text-gray-600">
            You will pay at delivery
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 mt-3 rounded"
        >
          Proceed to Review
        </button>
      </form>
    </div>
  );
};

export default PaymentPage;