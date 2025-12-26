import 'dotenv/config';
import { Elysia } from "elysia";

import { msgsZ, insertMessage } from '@smaq/db';

const app = new Elysia();

app.post("/msg", async ({ body }) => {
  const msg = await insertMessage(body);
  console.log(msg.id);
  return msg;
}, {
  body: msgsZ
});

app.listen(3000);
console.log("Started on localhost:3000")

