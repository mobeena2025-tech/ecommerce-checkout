import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddressPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.phone || formData.phone.length !== 10)
      newErrors.phone = "Valid phone number required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.pincode || formData.pincode.length !== 6)
      newErrors.pincode = "Valid pincode required";

    return newErrors;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      navigate("/payment");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96"
      >
        <h1 className="text-2xl font-bold mb-4">Shipping Address</h1>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full p-2 border mb-2"
          onChange={handleChange}
        />
        <p className="text-red-500 text-sm">{errors.name}</p>

        {/* Phone */}
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="w-full p-2 border mb-2"
          onChange={handleChange}
        />
        <p className="text-red-500 text-sm">{errors.phone}</p>

        {/* Address */}
        <input
          type="text"
          name="address"
          placeholder="Address"
          className="w-full p-2 border mb-2"
          onChange={handleChange}
        />
        <p className="text-red-500 text-sm">{errors.address}</p>

        {/* City */}
        <input
          type="text"
          name="city"
          placeholder="City"
          className="w-full p-2 border mb-2"
          onChange={handleChange}
        />
        <p className="text-red-500 text-sm">{errors.city}</p>

        {/* Pincode */}
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          className="w-full p-2 border mb-2"
          onChange={handleChange}
        />
        <p className="text-red-500 text-sm">{errors.pincode}</p>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 mt-3 rounded"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  );
};

export default AddressPage;