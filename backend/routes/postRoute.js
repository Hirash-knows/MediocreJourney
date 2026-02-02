import express from 'express';
import { request as natsRequest } from '../nats/client.js';

const router = express.Router();

router.post('/images', async (req, res) => {
  const { query } = req.body;

  if (!query || typeof query !== 'string' || !query.trim()) {
    return res.status(400).json({ error: 'Invalid prompt' });
  }


  let reply;
  try {
    reply = await natsRequest('rag.image', { query });
  } catch (err) {
    if (err.code === 'TIMEOUT') {
      return res.status(504).json({ error: 'RAG timeout' });
    }
    return res.status(502).json({ error: 'RAG unavailable' });
  }

  if (!Array.isArray(reply.images)) {
    return res.status(502).json({ error: 'Invalid RAG response' });
  }
    
    console.log("NATS reply", reply);

  // ✅ ID → URL conversion (backend responsibility)
  const images = reply.images.map(img => ({
    url: `/images/${img.id}`,
    title: img.title,
  }));

  res.json({ images });
});

export default router;

