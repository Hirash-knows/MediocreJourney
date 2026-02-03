import "dotenv/config";
import { connect } from 'nats';
import { getImagesCollection } from '../db/mongo.js';


const MAXIMAGE = 10;

export async function startRAGSubscriber(natsUrl) {
  const nc = await connect({ servers: natsUrl });
  console.log('RAG connected to NATS');

  const sub = nc.subscribe('process.env.NATS_SUBJECT');

  for await (const msg of sub) {
    try {
      const { query } = JSON.parse(msg.data.toString());

      const count =
        Math.floor(Math.random() * MAXIMAGE) + 1;

      const docs = await getImagesCollection()
        .aggregate([
          { $sample: { size: count } },
          {
            $project: {
              _id: 1,
              'metadata.title': 1
            }
          }
        ])
        .toArray();
      
      const images = docs.map(doc => ({
        id: doc._id.toString(),
        title: doc.metadata?.title
      }));

      msg.respond(
        Buffer.from(
          JSON.stringify({ images})
        )
      );

    } catch (err) {
      console.error('RAG error:', err);
    }
  }
}


