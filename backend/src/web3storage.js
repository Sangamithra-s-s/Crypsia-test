const { Web3Storage, File } = require('web3.storage');

function getClient() {
  const key = process.env.WEB3STORAGE_KEY;
  if (!key) throw new Error('WEB3STORAGE_KEY not set');
  return new Web3Storage({ token: key });
}

async function uploadFile(file) {
  const client = getClient();
  const f = new File([file.buffer], file.originalname || 'file.bin');
  const cid = await client.put([f]);
  return 'ipfs://' + cid;
}

module.exports = { uploadFile };
