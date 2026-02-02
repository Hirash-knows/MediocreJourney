import { connect } from 'nats';
import { getImagesCollection } from '../db/mongo.js';
import { pickRandomIds } from './helper.js';

export async function startRAGSubscriber(natsUrl) {
  const nc = await connect({ servers: natsUrl });
  console.log('RAG connected to NATS');

  const sub = nc.subscribe('rag.image');

  for await (const msg of sub) {
    try {
      const { query } = JSON.parse(msg.data.toString());

      const count =
        Math.floor(Math.random() * 10) + 1;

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


      // const selected = pickRandomIds(allIds);
      
      const images = docs.map(doc => ({
        id: doc._id.toString(),
        title: doc.metadata?.title
      }));

      // const images = await getImagesCollection()
      //   .find({}, { projection: { _id: 1, 'metadata.title':1 } })
      //   .toArray();

      // const allIds = images.map(doc => doc._id.toString());

      
      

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


