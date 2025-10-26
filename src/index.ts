import { Hono } from "hono";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/message", (c) => {
  return c.text("Hello World!");
});

app.get("/hello-ai", async(c) => {
  const results = await c.env.AI.run("@cf/meta/llama-3-8b-instruct", {
  messages: [
    {"role": "user", "content": "say hello world in five different languages"}
  ]
});
return c.json(results);
//calls Llama 3 to say hello world in five different langauges

})
export default app

