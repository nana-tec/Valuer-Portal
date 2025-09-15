import React, { useState } from "react";
import { useParams } from "react-router-dom";

const PolicyDetails = () => {
  const { id } = useParams<{ id?: string }>();

  const policies: Record<string, { title: string; client: string; risk: string; details: string }> = {
    "return-policy": {
      title: "Return Policy",
      client: "John Doe",
      risk: "Low risk of return fraud",
      details: "You may return items within 30 days…"
    },
    "warranty-policy": {
      title: "Warranty Policy",
      client: "Jane Smith",
      risk: "Medium",
      details: "Warranty lasts for 12 months from purchase…"
    },
    "privacy-policy": {
      title: "Privacy Policy",
      client: "All Customers",
      risk: "Data confidentiality risk",
      details: "We respect your privacy and protect your data…"
    }
  };

  const policy = id ? policies[id] : undefined;

  const [newValue, setNewValue] = useState("");
  const [comments, setComments] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitting valuation:", { policyId: id, newValue, comments });
    setNewValue("");
    setComments("");
    alert("Valuation submitted!");
  };

  if (!policy) return <h2 className="ml-56 mt-20 text-xl font-semibold text-gray-700">Policy not found</h2>;

  return (
    <div className="ml-56 mt-16 p-6">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-3xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">{policy.title}</h2>
        <p className="mb-2"><span className="font-semibold">Client:</span> {policy.client}</p>
        <p className="mb-2"><span className="font-semibold">Risk:</span> {policy.risk}</p>
        <p className="mb-4"><span className="font-semibold">Details:</span> {policy.details}</p>

        <h3 className="text-xl font-semibold mb-4">Enter New Valuation</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="font-medium mb-1">New Value:</label>
            <input
              type="number"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              required
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-medium mb-1">Comments:</label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="border rounded p-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-all w-40"
          >
            Submit Valuation
          </button>
        </form>
      </div>
    </div>
  );
};

export default PolicyDetails;