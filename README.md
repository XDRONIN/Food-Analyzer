# Food Analyzer Hackathon Starter

This project is a complete Node.js + Express starter scaffold for a food analysis service that integrates with WhatsApp and a generative AI model like Google's Gemini. It's designed to be quickly deployed for a hackathon.

The service can receive a text description or an image of a food item via WhatsApp, analyze it to determine ingredients and nutritional information, check the ingredients against user-specific rules (like allergies or medical conditions), and send a formatted, user-friendly response back.

## Core Features

- **WhatsApp Integration**: Handles webhook verification and message receiving (text and images).
- **AI-Powered Analysis**: Pluggable service to call an external AI API (like Gemini) to analyze food from text or images.
- **Rules Engine**: A simple, JSON-based rules engine to check for allergies, dietary restrictions, and medication conflicts.
- **Orchestration API**: A clean internal API (`/analyze`) that decouples the webhook logic from the core analysis pipeline.
- **Extensible Services**: Logic is broken down into services for AI, rules, and formatting, making them easy to modify.
- **Pre-configured for Deployment**: Includes `Dockerfile`, `.gitignore`, and `.env.example` to get started quickly.

## How to Run Locally

1.  **Prerequisites**:
    *   Node.js (v18 or later recommended)
    *   `npm` or `yarn`

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Set Up Environment Variables**:
    *   Copy the example environment file:
        ```bash
        cp .env.example .env
        ```
    *   Open the `.env` file and fill in the required credentials. See `credentials.md` for a detailed guide on where to find these values.

4.  **Run the Server**:
    *   **Development Mode** (with auto-reloading via `nodemon`):
        ```bash
        npm run dev
        ```
    *   **Production Mode**:
        ```bash
        npm start
        ```
    The server will start on the port specified in your `.env` file (default is 3000).

## Quick Demo (using cURL)

You can test the core analysis logic by sending requests directly to the `/analyze` endpoint.

**Demo 1: Analyze by Text**

```bash
curl -X POST http://localhost:3000/analyze \
-H "Content-Type: application/json" \
-d '{
      "text": "a handful of peanuts and a glass of milk",
      "from": "1234567890",
      "user_profile": {
        "allergies": ["peanuts", "dairy"],
        "conditions": [],
        "medications": []
      }
    }'
```

**Demo 2: Analyze by Image URL**

This simulates the flow after the webhook has received an image and fetched its temporary URL.

```bash
curl -X POST http://localhost:3000/analyze \
-H "Content-Type: application/json" \
-d '{
      "image_url": "https://i.imgur.com/some-food-image.jpeg",
      "from": "1234567890",
      "user_profile": {
        "allergies": [],
        "conditions": ["diabetes"],
        "medications": ["statins"]
      }
    }'
```

The server will process the request, log the simulated actions (like calling Gemini and sending a WhatsApp message) to the console, and return `{"ok": true}`.

## Mapping to an n8n Workflow

This Node.js application can be seen as a more customizable and scalable alternative to a visual workflow tool like n8n. Here's how the concepts map:

| Node.js Application Component                                  | n8n Equivalent Node                                                               |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **`POST /webhook` endpoint in `webhook.js`**                     | **Webhook Trigger Node** (to receive the initial call from WhatsApp).             |
| **Internal `axios` call from `/webhook` to `/analyze`**          | **HTTP Request Node** (to call the next step in the workflow).                      |
| **`POST /analyze` endpoint in `analyze.js`**                     | The start of the main data processing flow.                                       |
| **`geminiService.analyzeText` / `analyzeImage`**                 | **Google Gemini Node** or a generic **HTTP Request Node** to call the AI API.       |
| **`rulesEngine.check`**                                          | **IF Node** or **Switch Node** to check for conditions. Can also be a **Code Node**. |
| **`formatter.formatResponse`**                                   | **Set Node** or **Code Node** to build the final message string.                    |
| **`whatsapp.sendWhatsAppMessage`**                               | **WhatsApp Business Cloud Node** (to send the reply).                             |
| **Fetching user profile from a database (hypothetical)**         | **Postgres/MySQL/Airtable Node** to look up user data.                              |
| **`.env` file**                                                | **Credentials Store** in n8n where you save API keys and tokens.                  |

By building this in Node.js, you gain more control over error handling, logging, performance, and custom logic that might be complex to implement in a purely visual workflow builder.