export const renderHomePage = (translationResult: string = '') => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Translator Service</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      max-width: 800px;
      margin: 2rem auto;
      padding: 0 1rem;
      background-color: #f5f5f5;
    }
    .container {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    h1 {
      color: #2c3e50;
      border-bottom: 2px solid #3498db;
      padding-bottom: 0.5rem;
      margin-bottom: 1.5rem;
    }
    .endpoint {
      background: #f8f9fa;
      padding: 1rem;
      border-left: 4px solid #3498db;
      margin-bottom: 1rem;
      border-radius: 0 4px 4px 0;
    }
    .example {
      color: #2980b9;
      font-family: monospace;
      background: #ecf0f1;
      padding: 0.5rem;
      border-radius: 4px;
      display: inline-block;
    }
    .footer {
      margin-top: 2rem;
      text-align: center;
      color: #7f8c8d;
      font-size: 0.9rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>AI-Powered Translation Service</h1>
    
    <h2>Available Endpoints</h2>
    
    <div class="endpoint">
      <h3>1. Translation Tool</h3>
      <form action="/message" method="get" class="translation-form">
        <div class="form-group">
          <label for="text">Text to translate:</label>
          <input type="text" id="text" name="text" placeholder="Enter text here" required>
        </div>
        <div class="form-group">
          <label for="to">Target language:</label>
          <input type="text" id="to" name="to" placeholder="Enter target language" required>
        </div>
        <button type="submit">Translate</button>
      </form>
      ${translationResult ? `
        <div class="result">
          <h4>Translation Result:</h4>
          <pre>${translationResult}</pre>
        </div>
      ` : ''}
    </div>
    
    <style>
      .translation-form {
        margin-top: 1rem;
      }
      .form-group {
        margin-bottom: 1rem;
      }
      .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        color: #2c3e50;
      }
      .form-group input {
        width: 100%;
        padding: 0.5rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 1rem;
      }
      button {
        background: #3498db;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
      }
      button:hover {
        background: #2980b9;
      }
      .result {
        margin-top: 1rem;
        padding: 1rem;
        background: #e8f4f8;
        border-radius: 4px;
      }
      .result pre {
        white-space: pre-wrap;
        word-wrap: break-word;
      }
    </style>

    <div class="endpoint">
      <h3>2. Demo Endpoint</h3>
      <p>See "Hello World" in five different languages:</p>
      <code class="example">/hello-ai</code>
    </div>

    <div class="footer">
      <p>Built with ❤️ using Cloudflare Workers & AI</p>
    </div>
  </div>
</body>
</html>
`;