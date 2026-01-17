import dotenv from 'dotenv';

dotenv.config();

const brokersValue = process.env.KAFKA_BROKERS ?? 'localhost:9092';

export const config = {
  port: Number(process.env.PORT ?? 3000),
  kafka: {
    brokers: brokersValue.split(',').map((item) => item.trim()),
    clientId: process.env.KAFKA_CLIENT_ID ?? 'kafka-mini',
    topic: process.env.KAFKA_TOPIC ?? 'demo-messages',
  },
};
