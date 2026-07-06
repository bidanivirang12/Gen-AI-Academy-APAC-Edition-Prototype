import { createClient } from 'redis';
import { config } from '../config';

export const redisClient = createClient({ url: config.redisUrl });

redisClient.on('error', (error) => {
  console.error('Redis Client Error', error);
});

export async function connectRedis(): Promise<void> {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
}

export async function closeRedis(): Promise<void> {
  if (redisClient.isOpen) {
    await redisClient.disconnect();
  }
}
