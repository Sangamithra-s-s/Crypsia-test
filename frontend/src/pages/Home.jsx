import React from 'react';
export default function Home(){
  return (
    <div>
      <div className="card">
        <h2 className="text-lg font-semibold">Welcome to Crypsia</h2>
        <p className="text-sm text-gray-600">Supply chain transparency for ethically sourced goods.</p>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h3 className="font-medium">For Farmers</h3>
          <p className="text-sm text-gray-600">Register batches, upload certificates, and receive fair payments.</p>
        </div>
        <div className="card">
          <h3 className="font-medium">For Distributors</h3>
          <p className="text-sm text-gray-600">Purchase verified products and track delivery.</p>
        </div>
        <div className="card">
          <h3 className="font-medium">For Consumers</h3>
          <p className="text-sm text-gray-600">Scan QR codes to verify product provenance before buying.</p>
        </div>
      </div>
    </div>
  );
}
