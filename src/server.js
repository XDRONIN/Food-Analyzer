// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');

// Import routes
const webhookRouter = require('./routes/webhook');
const analyzeRouter = require('./routes/analyze');

// Create Express app
const app = express();

// Middleware
// Use body-parser to parse JSON bodies from webhooks and API calls
app.use(bodyParser.json());

// A simple root route for health checks
app.get('/', (req, res) => {
  res.send('Food Analyzer API is running!');
});

// Mount the routers
// All WhatsApp webhook traffic goes to /webhook
app.use('/webhook', webhookRouter);
// The internal analysis orchestrator is at /analyze
app.use('/analyze', analyzeRouter);


// Get port from environment variables or default to 3000
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
  console.log('Make sure your ngrok tunnel is pointing to this port.');
  if (!process.env.WHATSAPP_VERIFY_TOKEN) {
    console.warn('Warning: WHATSAPP_VERIFY_TOKEN is not set. Webhook verification will fail.');
  }
});