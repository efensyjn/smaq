import { Elysia } from "elysia";

import { msgsZ } from '@smaq/db';

const app = new Elysia();

app.post("/msg", ({ body }) => {
  console.log(body);
}, {
  body: msgsZ
});

app.listen(3000);
console.log("Started on localhost:3000")
