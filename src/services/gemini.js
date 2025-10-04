const axios = require('axios');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_BASE_URL = process.env.GEMINI_BASE_URL;

/**
 * Parses the raw response from the Gemini API into a standardized format.
 * @param {object} data - The 'data' object from the Gemini API response.
 * @returns {{ingredients: string[], nutrition: {calories: number, protein: number, carbs: number, fat: number}}}
 */
const parseGeminiResponse = (data) => {
  // TODO: Implement robust parsing of the actual Gemini API response.
  // This is a placeholder implementation. The actual structure of the response
  // will depend on the prompt and the model's output.
  // It's crucial to handle cases where parts of the response are missing.
  console.log('Parsing Gemini response:', JSON.stringify(data, null, 2));

  // Example of a potential (simplified) response structure.
  // You would need to extract the text content and parse it.
  const content = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

  // For now, we simulate a successful parse.
  // In a real scenario, you'd use regex or structured JSON output from Gemini.
  if (content.includes("error") || content.length === 0) {
    return {
        ingredients: ["mock ingredient: tomato", "mock ingredient: cheese"],
        nutrition: { calories: 150, protein: 8, carbs: 15, fat: 6 },
    };
  }

  return {
    ingredients: ["mock ingredient: flour", "mock ingredient: water", "mock ingredient: yeast"],
    nutrition: { calories: 250, protein: 10, carbs: 45, fat: 2 },
  };
};

/**
 * Analyzes a given text using the Gemini API.
 * @param {string} text - The text to analyze (e.g., "a slice of pizza").
 * @returns {Promise<object>} - A promise that resolves to the parsed analysis.
 */
const analyzeText = async (text) => {
  if (!GEMINI_API_KEY || !GEMINI_BASE_URL) {
    throw new Error('Gemini API key or base URL is not configured.');
  }

  const endpoint = `${GEMINI_BASE_URL}/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;
  const payload = {
    contents: [{
      parts: [{
        text: `Analyze the following food item and return a list of ingredients and estimated nutritional values (calories, protein, carbs, fat). Your response should be a JSON object. Food: "${text}"`
      }]
    }]
  };

  try {
    // In a real implementation, you would make the axios call.
    // For this scaffold, we simulate the call and return a mock response.
    console.log(`Simulating Gemini API call for text: "${text}"`);
    // const response = await axios.post(endpoint, payload);
    // return parseGeminiResponse(response.data);

    // --- Mock Implementation ---
    const mockApiResponse = {
      candidates: [{
        content: {
          parts: [{
            text: "{\n  \"ingredients\": [\"tomato sauce\", \"mozzarella cheese\", \"pepperoni\"],\n  \"nutrition\": {\"calories\": 285, \"protein\": 12, \"carbs\": 25, \"fat\": 15}\n}"
          }]
        }
      }]
    };
    return parseGeminiResponse(mockApiResponse);
    // --- End Mock Implementation ---

  } catch (error) {
    console.error('Error calling Gemini API:', error.response ? error.response.data : error.message);
    // Consider implementing rate-limiting checks or retries here.
    throw new Error('Failed to analyze text with Gemini.');
  }
};

/**
 * Analyzes an image from a URL using the Gemini Vision API.
 * @param {string} imageUrl - The URL of the image to analyze.
 * @returns {Promise<object>} - A promise that resolves to the parsed analysis.
 */
const analyzeImage = async (imageUrl) => {
  if (!GEMINI_API_KEY || !GEMINI_BASE_URL) {
    throw new Error('Gemini API key or base URL is not configured.');
  }

  // NOTE: This uses the gemini-pro-vision model
  const endpoint = `${GEMINI_BASE_URL}/gemini-pro-vision:generateContent?key=${GEMINI_API_KEY}`;
  const payload = {
    contents: [{
      parts: [
        { text: "Analyze the food in this image. Return a list of ingredients and estimated nutritional values (calories, protein, carbs, fat) as a JSON object." },
        {
          inline_data: {
            // In a real implementation, you would fetch the image from the URL,
            // convert it to base64, and place it here.
            // This is a placeholder.
            mime_type: "image/jpeg",
            data: "/9j/4AAQSkZJRgABAQEASABIAAD..." // Placeholder for base64 image data
          }
        }
      ]
    }]
  };

  try {
    // In a real implementation, you would make the axios call.
    // For this scaffold, we simulate the call and return a mock response.
    console.log(`Simulating Gemini API call for image URL: "${imageUrl}"`);
    // TODO: First, fetch the image from imageUrl, then convert to base64.
    // const imageResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
    // const base64Image = Buffer.from(imageResponse.data, 'binary').toString('base64');
    // payload.contents[0].parts[1].inline_data.data = base64Image;
    // const response = await axios.post(endpoint, payload);
    // return parseGeminiResponse(response.data);

    // --- Mock Implementation ---
    const mockApiResponse = {
      candidates: [{
        content: {
          parts: [{
            text: "{\n  \"ingredients\": [\"bun\", \"beef patty\", \"lettuce\", \"tomato\", \"cheese\"],\n  \"nutrition\": {\"calories\": 550, \"protein\": 30, \"carbs\": 40, \"fat\": 30}\n}"
          }]
        }
      }]
    };
    return parseGeminiResponse(mockApiResponse);
    // --- End Mock Implementation ---

  } catch (error) {
    console.error('Error calling Gemini Vision API:', error.response ? error.response.data : error.message);
    throw new Error('Failed to analyze image with Gemini.');
  }
};

module.exports = {
  analyzeText,
  analyzeImage,
};