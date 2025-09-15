import React from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const policies = [
    { name: "Return Policy", id: "return-policy" },
    { name: "Warranty Policy", id: "warranty-policy" },
    { name: "Privacy Policy", id: "privacy-policy" }
  ];

  return (
    <div className="ml-56 mt-16 p-6">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Our Policies</h2>
      <div className="space-y-4">
        {policies.map((policy) => (
          <Link
            key={policy.id}
            to={`/policies/${policy.id}`}
            className="block bg-blue-50 shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-green-600"
          >
            <h3 className="text-xl font-semibold text-gray-800">{policy.name}</h3>
            <p className="text-gray-600 mt-1">Click to view detailed policy information.</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
