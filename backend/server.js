import { randomUUID } from 'node:crypto';
import cors from 'cors';
import express from 'express';
import { faker } from '@faker-js/faker';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function createMessage() {
  const first = faker.person.firstName().toLowerCase();
  const last = faker.person.lastName().toLowerCase();

  return {
    id: randomUUID(),
    from: `${first}@${last}`,
    subject: faker.lorem.sentence({ min: 2, max: 8 }),
    body: faker.lorem.paragraphs({ min: 1, max: 3 }),
    received: Math.floor(Date.now() / 1000) - faker.number.int({ min: 0, max: 3600 }),
  };
}

app.get('/messages/unread', (req, res) => {
  const count = faker.number.int({ min: 0, max: 3 });
  const messages = Array.from({ length: count }, () => createMessage());

  res.json({
    status: 'ok',
    timestamp: Math.floor(Date.now() / 1000),
    messages,
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
