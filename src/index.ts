import { Hono } from "hono";
//Hono providee additonal usage and bindings.

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/message", (c) => {
  return c.text("This is a AI translation service. Refer to the readme for advice.");
  //homepage linking to the readme.
});

app.get("/hello-ai", async(c) => {
  const results = await c.env.AI.run("@cf/meta/llama-3-8b-instruct", {
    messages: [
      {"role": "user", "content": "say hello world in five different languages"}
    ]
  });
  return c.json(results);
});
///hello-ai template from the video referenced in the readme, testing the language translation software


// New endpoint that accepts text to translate
app.get("/translate", async(c) => {
  // Get the text and target language from query parameters
  const text = c.req.query('text') || 'Hello';
  const language = c.req.query('to') || 'Spanish';
  const results = await c.env.AI.run("@cf/meta/llama-3-8b-instruct", {
    messages: [
      {"role": "user", "content": `Translate "${text}" to ${language}`}
    ]
  });
  return c.json(results);
});
//Receives values than translates them using the same intrust as the hell-ai template
//however of coure it's adaped to suit the nwer inputs.


export default app
