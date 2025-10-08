Frontend setup:

1. Install:
   cd frontend
   npm install

2. Build Tailwind CSS (dev server will do it via vite)
   npm run dev

3. Configure env:
   create .env with:
   VITE_API_URL=http://localhost:4000
   VITE_APP_URL=http://localhost:5173
   VITE_RAZORPAY_KEY_ID=rzp_test_xxx

Note: Razorpay checkout requires including the Razorpay script in index.html or loading at runtime.
