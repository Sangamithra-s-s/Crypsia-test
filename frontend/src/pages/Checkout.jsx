import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Checkout(){
  const { batchId } = useParams();
  const navigate = useNavigate();
  const [batch, setBatch] = useState(null);

  useEffect(()=>{ fetch(); }, []);
  async function fetch(){
    const res = await axios.get(`${import.meta.env.VITE_API_URL||'http://localhost:4000'}/api/batches`);
    const found = (res.data.batches||[]).find(b=>b.batchId===batchId);
    setBatch(found || null);
  }

  async function handlePay(){
    // create order via backend
    const res = await axios.post(`${import.meta.env.VITE_API_URL||'http://localhost:4000'}/api/checkout/create-order`, {
      batchId,
      amount: batch.price, // in paise
      distributorId: 2
    });
    const order = res.data.order;
    // open Razorpay checkout (simple flow) - front-end integration requires key_id from backend or env
    const options = {
      key: process.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_xxx',
      amount: order.amount,
      order_id: order.id,
      name: 'Crypsia',
      description: `Purchase ${batch.product}`,
      handler: function (resp) {
        alert('Payment successful: ' + resp.razorpay_payment_id + '\nSimulation: webhook will be called by Razorpay sandbox.');
        navigate('/market');
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  if(!batch) return <div>Loading...</div>;
  return (
    <div className="card">
      <h2 className="text-lg font-semibold">Checkout - {batch.product}</h2>
      <div className="mt-2">Price: ₹{batch.price/100}</div>
      <div className="mt-4">
        <button onClick={handlePay} className="bg-green-600 text-white px-4 py-2 rounded">Pay with Razorpay</button>
      </div>
    </div>
  );
}
