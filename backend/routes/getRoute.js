import { ObjectId } from 'mongodb';
import { getBucket } from '../db/mongo.js';

import express from "express";
const router = express.Router();

router.get("/images/:id", (req,res)=>{
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid media ID' });
  }

  const bucket = getBucket();
  const objectId = new ObjectId(id);

  const downloadStream = bucket.openDownloadStream(objectId);

  let headersSent = false;

  downloadStream.on('file', (file) => {
    headersSent = true;

    res.setHeader(
      'Content-Type',
      file.metadata?.contentType || 'application/octet-stream'
    );

  });

  downloadStream.on('error', (err) => {
    if (!headersSent) {
      return res.status(404).json({ error: 'Media not found' });
    }
    res.destroy(err);
  });


  downloadStream.pipe(res);
});


export default router;
