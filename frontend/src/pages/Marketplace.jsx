import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Marketplace(){
  const [batches, setBatches] = useState([]);
  useEffect(()=>{ fetch(); }, []);
  async function fetch(){
    const res = await axios.get(`${import.meta.env.VITE_API_URL||'http://localhost:4000'}/api/batches`);
    setBatches(res.data.batches || []);
  }
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Marketplace</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {batches.map(b=>(
          <div key={b.batchId} className="card">
            <div className="font-medium">{b.product}</div>
            <div className="text-sm text-gray-600">Batch: {b.batchId}</div>
            <div className="mt-2">Price: ₹{b.price/100}</div>
            <div className="mt-3">
              <Link to={`/batch/${b.batchId}`} className="text-indigo-600">View</Link>
              <Link to={`/checkout/${b.batchId}`} className="ml-4 text-green-600">Buy</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
