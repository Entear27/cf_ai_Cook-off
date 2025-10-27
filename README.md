# AI Translation Service

A Cloudflare Workers project that provides AI-powered translation using Llama 3.

# Credits

The following video was used to build from it's template and connect towards cloudflare worker- https://www.bing.com/videos/riverview/relatedvideo?&q=cloudflaire+workers+start+guide&&mid=F94DE7DE046D9F12E67FF94DE7DE046D9F12E67F&mmscn=mtsc&aps=11&FORM=VRDGAR

As per the recommendation as well AI was used to sort the user-input into translation, as well properly format this and the readme. The prompts will be used in a seperate prompts sheet

## Setup & Development

Install dependencies:
```bash
npm install
```

Run locally:
```bash
npm run dev
```

Deploy to Cloudflare:
```bash
npm run deploy
```

Generate TypeScript bindings:
```bash
npm run cf-typegen
```

## API Usage

### Translation Endpoint

Use the `/translate` endpoint to translate text to different languages.

#### Parameters:
- `text`: The text you want to translate (defaults to "Hello")
- `to`: The target language (defaults to "Spanish")

#### Examples:

1. Basic translation (to Spanish):
```
/translate?text=Hello
```

2. Specify language:
```
/translate?text=Good morning&to=Japanese
/translate?text=I love programming&to=French
/translate?text=How are you&to=German
/translate?text=Thank you&to=Italian
```

### Demo Endpoint

Use `/hello-ai` to see "Hello World" translated into five different languages:
```
/hello-ai
```

## Implementation Note

The app uses Hono framework with Cloudflare Bindings:

```typescript
const app = new Hono<{ Bindings: CloudflareBindings }>()
```
