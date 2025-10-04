const express = require('express');
const geminiService = require('../services/gemini');
const rulesEngine = require('../services/rulesEngine');
const formatter = require('../services/formatter');
const { sendWhatsAppMessage } = require('../utils/whatsapp');
const router = express.Router();

/**
 * The core orchestration route. It receives a payload with food information,
 * gets an analysis, checks it against rules, formats a response, and sends it.
 */
router.post('/', async (req, res) => {
  const { text, image_url, from, user_profile } = req.body;

  if (!text && !image_url) {
    return res.status(400).json({ ok: false, error: 'Missing text or image_url' });
  }

  try {
    let analysisResult;

    // Step 1: Call Gemini service for analysis
    if (image_url) {
      console.log(`Analyzing image for user: ${from}`);
      analysisResult = await geminiService.analyzeImage(image_url);
    } else {
      console.log(`Analyzing text for user: ${from}`);
      analysisResult = await geminiService.analyzeText(text);
    }

    // Handle cases where Gemini returns no ingredients
    if (!analysisResult || !analysisResult.ingredients || analysisResult.ingredients.length === 0) {
      console.log('Gemini analysis returned no ingredients. Sending a generic response.');
      const noIngredientsMessage = "I'm sorry, I couldn't identify any specific food items from the information provided. Please try a clearer image or a more descriptive text.";
      await sendWhatsAppMessage(from, noIngredientsMessage);
      return res.json({ ok: true, message: 'Handled no-ingredients case.' });
    }

    // Step 2: Run the results through the rules engine
    console.log(`Checking ingredients against rules for user: ${from}`);
    const rulesResult = rulesEngine.check(analysisResult.ingredients, user_profile);

    // Step 3: Format the response
    console.log(`Formatting response for user: ${from}`);
    const finalMessage = formatter.formatResponse({
      ...analysisResult,
      ...rulesResult,
    });

    // Step 4: Send the formatted message back to the user
    console.log(`Sending final response to user: ${from}`);
    await sendWhatsAppMessage(from, finalMessage);

    // Step 5: Return a success response to the caller (the webhook)
    res.json({ ok: true });

  } catch (error) {
    console.error(`Full analysis pipeline error for user ${from}:`, error);
    // Send a user-friendly error message
    try {
      const errorMessage = "I'm sorry, but I encountered an unexpected error while analyzing your request. Please try again later.";
      await sendWhatsAppMessage(from, errorMessage);
    } catch (sendError) {
      console.error(`Failed to send error message to user ${from}:`, sendError);
    }

    // Return an error response to the caller
    res.status(500).json({ ok: false, error: 'An internal server error occurred.' });
  }
});

module.exports = router;