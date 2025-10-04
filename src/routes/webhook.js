const express = require('express');
const axios = require('axios');
const { getWhatsAppMediaUrl } = require('../utils/whatsapp');
const router = express.Router();

const WHATSAPP_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

/**
 * Route for WhatsApp webhook verification (one-time setup).
 * See: https://developers.facebook.com/docs/graph-api/webhooks/getting-started#verification-requests
 */
router.get('/', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === WHATSAPP_VERIFY_TOKEN) {
    console.log('Webhook verified successfully!');
    res.status(200).send(challenge);
  } else {
    console.error('Webhook verification failed.');
    res.sendStatus(403);
  }
});

/**
 * Route for receiving WhatsApp message notifications.
 */
router.post('/', async (req, res) => {
  const notification = req.body;

  // Log the entire notification for debugging
  console.log('Received WhatsApp notification:', JSON.stringify(notification, null, 2));

  // WhatsApp notifications can have many forms. We are interested in messages.
  const message = notification.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (!message) {
    // This could be a status update or another type of notification.
    // We acknowledge it to prevent repeated delivery attempts.
    return res.sendStatus(200);
  }

  const from = message.from;
  const userProfile = {
      // In a real app, you would fetch user preferences from your database
      // based on the 'from' phone number.
      // Example:
      allergies: ['peanuts', 'shellfish', 'soy'],
      conditions: ['diabetes', 'hypertension'],
      medications: ['statins']
  };

  let analysisPayload = { from, user_profile: userProfile };
  let analysisRequested = false;

  // Case 1: User sent a text message
  if (message.type === 'text') {
    analysisPayload.text = message.text.body;
    analysisRequested = true;
  }
  // Case 2: User sent an image
  else if (message.type === 'image') {
    const imageId = message.image.id;
    // To analyze the image, we first need to get its temporary URL from Meta's servers
    const imageUrl = await getWhatsAppMediaUrl(imageId);
    if (imageUrl) {
        analysisPayload.image_url = imageUrl;
        analysisPayload.image_id = imageId; // for reference
        analysisRequested = true;
    } else {
        console.error(`Could not retrieve media URL for image ID: ${imageId}`);
    }
  }

  // If we have a valid request, forward it to our internal /analyze endpoint
  if (analysisRequested) {
    try {
      const serverUrl = `${req.protocol}://${req.get('host')}`;
      console.log(`Forwarding to internal /analyze endpoint: ${serverUrl}/analyze`);

      // We make an internal HTTP request to our own /analyze endpoint.
      // This decouples the webhook logic from the analysis orchestration logic.
      await axios.post(`${serverUrl}/analyze`, analysisPayload);

    } catch (error) {
      console.error('Error forwarding request to /analyze endpoint:', error.message);
      // We don't send a failure message here to avoid potential loops.
      // The /analyze endpoint is responsible for its own error handling.
    }
  }

  // Always respond with 200 OK to WhatsApp to acknowledge receipt of the notification.
  // Failure to do so will result in repeated notifications.
  res.sendStatus(200);
});

module.exports = router;