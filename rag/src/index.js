import 'dotenv/config';
import { connectMongo } from '../db/mongo.js';
import { startRAGSubscriber } from '../nats/subscriber.js';
import {Command} from "commander";

// dotenv.config({ path: new URL('../.env', import.meta.url) });

await connectMongo(
  process.env.MONGO_URI,
  process.env.MONGO_DB
);

const NATS_PORT= process.env.NATS_PORT;

const program = new Command();
program
    .option("-i --ip <string>", "Server IP")

program.parse(process.argv);
const options = program.opts();

const finalIP = options.ip || process.env.NATS_URL;

await startRAGSubscriber(finalIP);

console.log('RAG service running');

