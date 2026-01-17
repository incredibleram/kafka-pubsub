import express from 'express';

import { config } from './config';
import { startConsumer } from './kafka/consumer';
import { disconnectProducer } from './kafka/producer';
import { messagesRouter } from './routes/messages';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/messages', messagesRouter);

let consumerStop: (() => Promise<void>) | null = null;

async function start(): Promise<void> {
  const consumer = await startConsumer();
  consumerStop = () => consumer.disconnect();

  const server = app.listen(config.port, () => {
    console.log(`server listening on :${config.port}`);
  });

  const shutdown = async () => {
    console.log('shutting down');
    await consumerStop?.();
    await disconnectProducer();
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('failed to start', error);
  process.exit(1);
});
