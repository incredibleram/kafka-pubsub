import { Router } from 'express';

import { sendMessage } from '../kafka/producer';

type MessageBody = {
  value?: string;
  key?: string;
};

export const messagesRouter = Router();

messagesRouter.post('/', async (req, res) => {
  const body = req.body as MessageBody;

  if (!body.value) {
    return res.status(400).json({ error: 'value is required' });
  }

  await sendMessage(body.value, body.key);
  return res.status(202).json({ status: 'queued' });
});
