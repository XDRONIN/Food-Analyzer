const axios = require('axios');

const WHATSAPP_API_TOKEN = process.env.WHATSAPP_API_TOKEN;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

/**
 * Sends a message to a WhatsApp user.
 * @param {string} to - The recipient's phone number.
 * @param {string} text - The message text to send.
 * @returns {Promise<object>} - A promise that resolves with the API response.
 */
const sendWhatsAppMessage = async (to, text) => {
  if (!WHATSAPP_API_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    console.error('WhatsApp API token or Phone Number ID is not configured.');
    return Promise.reject('WhatsApp credentials not set.');
  }

  const endpoint = `https://graph.facebook.com/v19.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;
  const payload = {
    messaging_product: 'whatsapp',
    to: to,
    text: { body: text },
  };

  try {
    // In a real implementation, you would uncomment the following lines.
    // For this scaffold, we simulate a successful send.
    console.log(`Simulating sending WhatsApp message to ${to}: "${text}"`);
    /*
    const response = await axios.post(endpoint, payload, {
      headers: {
        'Authorization': `Bearer ${WHATSAPP_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });
    console.log('WhatsApp message sent successfully:', response.data);
    return response.data;
    */

    // --- Mock Implementation ---
    return Promise.resolve({ ok: true, message: "Message sent successfully (simulated)." });
    // --- End Mock Implementation ---

  } catch (error) {
    console.error('Error sending WhatsApp message:', error.response ? error.response.data : error.message);
    throw new Error('Failed to send WhatsApp message.');
  }
};


/**
 * Fetches the URL for a media item from WhatsApp.
 * In a real-world scenario, you would then download the media from this URL.
 * @param {string} mediaId - The ID of the media to fetch.
 * @returns {Promise<string|null>} A promise that resolves to the media URL, or null if failed.
 */
const getWhatsAppMediaUrl = async (mediaId) => {
    if (!WHATSAPP_API_TOKEN) {
        console.error('WhatsApp API token is not configured.');
        return null;
    }
    const endpoint = `https://graph.facebook.com/v19.0/${mediaId}`;
    try {
        // In a real implementation, you would make this API call.
        /*
        const response = await axios.get(endpoint, {
            headers: { 'Authorization': `Bearer ${WHATSAPP_API_TOKEN}` }
        });
        return response.data.url; // The temporary URL for the media
        */

        // --- Mock Implementation ---
        console.log(`Simulating fetch for media URL with ID: ${mediaId}`);
        // This would be a temporary, authenticated URL from Meta.
        return `https://lookaside.fbsbx.com/whatsapp_business/attachments/?mid=${mediaId}&... (mocked)`;
        // --- End Mock Implementation ---

    } catch (error) {
        console.error('Error fetching WhatsApp media URL:', error.response ? error.response.data : error.message);
        return null;
    }
};


module.exports = {
  sendWhatsAppMessage,
  getWhatsAppMediaUrl
};