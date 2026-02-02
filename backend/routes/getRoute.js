import { ObjectId } from 'mongodb';
import { getBucket } from '../db/mongo.js';

import express from "express";
const router = express.Router();

router.get("/images/:id", (req,res)=>{
  const { id } = req.params;

  // 1️⃣ Validate ObjectId
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid media ID' });
  }

  const bucket = getBucket();
  const objectId = new ObjectId(id);

  // 2️⃣ Open download stream
  const downloadStream = bucket.openDownloadStream(objectId);

  let headersSent = false;

  // 3️⃣ Metadata available
  downloadStream.on('file', (file) => {
    headersSent = true;

    // Content-Type is stored in metadata (DB is source of truth)
    res.setHeader(
      'Content-Type',
      file.metadata?.contentType || 'application/octet-stream'
    );

    // Cache-Control (optional, metadata-driven)
    // Stream is starting
  });

  // 4️⃣ Handle not found / DB errors
  downloadStream.on('error', (err) => {
    if (!headersSent) {
      // Happens when file does not exist
      return res.status(404).json({ error: 'Media not found' });
    }

    // If headers already sent, just destroy the connection
    res.destroy(err);
  });

  // 5️⃣ Pipe stream → response
  downloadStream.pipe(res);
});


export default router;
