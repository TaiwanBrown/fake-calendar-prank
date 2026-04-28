// Vercel Serverless Function
// This retrieves all tracking data from Vercel KV

import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get all keys from the list
    const keys = await kv.lrange('scammer:list', 0, -1);

    if (!keys || keys.length === 0) {
      return res.status(200).json([]);
    }

    // Get all data
    const allData = [];
    for (const key of keys) {
      const data = await kv.get(key);
      if (data) {
        allData.push(typeof data === 'string' ? JSON.parse(data) : data);
      }
    }

    console.log(`✅ Retrieved ${allData.length} records`);

    return res.status(200).json(allData);

  } catch (error) {
    console.error('❌ Error retrieving data:', error);
    return res.status(500).json({ 
      error: 'Failed to retrieve data',
      message: error.message 
    });
  }
}
