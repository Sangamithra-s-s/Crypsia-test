import React, { useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';

export default function Scanner(){
  const divId = 'reader';
  const navigate = useNavigate();
  useEffect(()=>{
    const html5QrCode = new Html5Qrcode(divId);
    Html5Qrcode.getCameras().then(devices => {
      if (devices && devices.length) {
        html5QrCode.start(
          { facingMode: "environment" },
          { fps: 10 },
          (decodedText) => {
            // decodedText expected to be URL like /batch/:id
            try {
              const u = new URL(decodedText);
              if (u.pathname.startsWith('/batch/')) {
                const id = u.pathname.split('/batch/')[1];
                navigate(`/batch/${id}`);
                html5QrCode.stop();
              }
            } catch(e){}
          },
          (errorMessage) => {}
        ).catch(err => { console.error(err); });
      }
    }).catch(err => { console.warn('No camera or permission denied', err); });
    return ()=> { Html5Qrcode.getCameras().then(()=>{}).catch(()=>{}); };
  }, []);
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Scan QR</h2>
      <div id={divId} style={{width: '100%'}}></div>
    </div>
  );
}
