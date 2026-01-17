import type { Consumer } from 'kafkajs';

import { config } from '../config';
import { kafka } from './client';

export async function startConsumer(): Promise<Consumer> {
  const consumer = kafka.consumer({
    groupId: `${config.kafka.clientId}-group`,
  });

  await consumer.connect();
  await consumer.subscribe({ topic: config.kafka.topic, fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const key = message.key?.toString();
      const value = message.value?.toString();
      console.log('kafka message', { key, value });
    },
  });

  return consumer;
}
