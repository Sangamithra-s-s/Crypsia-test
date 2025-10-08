import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function BatchView(){
  const { id } = useParams();
  const [batch, setBatch] = useState(null);
  useEffect(()=>{ if(id) fetch(); }, [id]);
  async function fetch(){
    const res = await axios.get(`${import.meta.env.VITE_API_URL||'http://localhost:4000'}/api/batches`);
    const found = (res.data.batches||[]).find(b=>b.batchId===id);
    setBatch(found || null);
  }
  if(!batch) return <div>Batch not found</div>;
  return (
    <div className="card">
      <h2 className="text-lg font-semibold">{batch.product}</h2>
      <div className="text-sm text-gray-600">Batch: {batch.batchId}</div>
      <div className="mt-2">IPFS: {batch.ipfsCid}</div>
      <div className="mt-2">State: {batch.state}</div>
      <div className="mt-2">Tx: {batch.txHash}</div>
    </div>
  );
}
