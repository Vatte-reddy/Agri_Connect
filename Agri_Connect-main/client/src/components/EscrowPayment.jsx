import React from "react";

export default function SecurePayment({ amount, onPay }) {
  return (
    <div className="border p-4 rounded-lg bg-green-50">
      <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
      <p className="mb-4 text-gray-600">Secure Amount: ₹{amount}</p>
      <button onClick={onPay} className="bg-green-600 text-white px-4 py-2 rounded">Pay Securely</button>
    </div>
  );
}