import type { Producer } from 'kafkajs';

import { config } from '../config';
import { kafka } from './client';

let producer: Producer | null = null;

export async function getProducer(): Promise<Producer> {
  if (!producer) {
    producer = kafka.producer();
    await producer.connect();
  }

  return producer;
}

export async function sendMessage(
  value: string,
  key?: string,
): Promise<void> {
  const instance = await getProducer();
  await instance.send({
    topic: config.kafka.topic,
    messages: [
      {
        key,
        value,
      },
    ],
  });
}

export async function disconnectProducer(): Promise<void> {
  if (producer) {
    await producer.disconnect();
    producer = null;
  }
}
