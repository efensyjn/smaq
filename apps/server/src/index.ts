import 'dotenv/config';
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";

import { msgsZ, insertMessage } from '@smaq/db';
import { auth } from '@smaq/auth'

const authapp = new Elysia()
  .use(
    cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  )
  .mount(auth.handler)
  .macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        const session = await auth.api.getSession({
          headers,
        });

        if (!session) return status(401);

        return {
          user: session.user,
          session: session.session,
        };
      },
    },
  });

const app = new Elysia();

app.use(authapp);

app.post("/msg", async ({ body }) => {
  const msg = await insertMessage(body);
  console.log(msg.id);
  return msg;
}, {
  body: msgsZ
});

app.listen(3000);
console.log("Started on localhost:3000")

