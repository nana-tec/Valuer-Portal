import React from "react";

const Profile = () => {
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Valuer",
    phone: "+254 712 345678",
  };

  return (
    <div className="ml-6 mt-4 p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">My Profile</h2>
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <p className="mb-2"><span className="font-semibold">Name:</span> {user.name}</p>
        <p className="mb-2"><span className="font-semibold">Email:</span> {user.email}</p>
        <p className="mb-2"><span className="font-semibold">Role:</span> {user.role}</p>
        <p className="mb-2"><span className="font-semibold">Phone:</span> {user.phone}</p>
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-all">Edit Profile</button>
      </div>
    </div>
  );
};

export default Profile;
