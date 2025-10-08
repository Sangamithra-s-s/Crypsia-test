Backend setup (enhanced)

1. Install dependencies
   cd backend
   npm install

2. Generate Prisma client and migrate (SQLite for demo)
   npx prisma generate
   npx prisma migrate dev --name init

3. Compile contracts in ../contract and set CONTRACT_ADDRESS in .env
   - In contract/: npm install && npx hardhat compile
   - Deploy to local node: npx hardhat node (new terminal) then npx hardhat run --network localhost scripts/deploy.js

4. Copy .env.example to .env and fill keys (RPC_URL, PRIVATE_KEY, CONTRACT_ADDRESS, WEB3STORAGE_KEY, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET)

5. Start backend:
   npm run dev
