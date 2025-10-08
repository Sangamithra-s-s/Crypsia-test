import React, { useState } from 'react';
import axios from 'axios';
import QRCode from 'qrcode.react';

export default function AddProduct(){
  const [batchId, setBatchId] = useState('');
  const [product, setProduct] = useState('');
  const [file, setFile] = useState(null);
  const [batch, setBatch] = useState(null);

  async function handleSubmit(e){
    e.preventDefault();
    const fd = new FormData();
    fd.append('batchId', batchId);
    fd.append('product', product);
    fd.append('quantity', 100);
    fd.append('price', 1000);
    fd.append('farmerId', 1); // demo user
    if (file) fd.append('certificate', file, file.name);
    const res = await axios.post(`${import.meta.env.VITE_API_URL||'http://localhost:4000'}/api/batches/register`, fd);
    setBatch(res.data.batch);
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add Product (Farmer)</h2>
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm">Batch ID</label>
          <input className="mt-1 w-full border rounded p-2" value={batchId} onChange={e=>setBatchId(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm">Product</label>
          <input className="mt-1 w-full border rounded p-2" value={product} onChange={e=>setProduct(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm">Certificate (optional)</label>
          <input type="file" onChange={e=>setFile(e.target.files[0])} />
        </div>
        <div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Register Batch</button>
        </div>
      </form>

      {batch && (
        <div className="mt-6 card">
          <h3 className="font-medium">Batch Registered</h3>
          <div>Batch: {batch.batchId}</div>
          <div>Product: {batch.product}</div>
          <div>IPFS: {batch.ipfsCid}</div>
          <div className="mt-3">
            <QRCode value={`${import.meta.env.VITE_APP_URL||'http://localhost:5173'}/batch/${batch.batchId}`} />
          </div>
        </div>
      )}
    </div>
  );
}
