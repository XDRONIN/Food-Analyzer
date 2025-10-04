# Required Credentials

This document lists all the credentials required to run the Food Analyzer application and where to find them. These values should be placed in a `.env` file in the project root.

---

### 1. Server Configuration

#### `PORT`
- **Description**: The port on which the Express server will run.
- **File & Path**: `.env` -> `PORT`
- **Where to get it**: You can typically leave this as `3000` for local development. Any available port will work.

---

### 2. WhatsApp API Credentials

To get your WhatsApp credentials, you must set up an app on the [Meta for Developers](https://developers.facebook.com/) portal.

#### `WHATSAPP_VERIFY_TOKEN`
- **Description**: A secret string you create. It's used to ensure that webhook setup requests are genuinely from Meta and not a malicious third party.
- **File & Path**: `.env` -> `WHATSAPP_VERIFY_TOKEN`
- **Where to get it**:
    1.  Go to your App's dashboard on the Meta for Developers portal.
    2.  Navigate to `WhatsApp` -> `API Setup`.
    3.  In the "Set up webhooks" section, you will be asked to provide a verify token. You can enter any random, secure string here (e.g., "hackathon-secret-123").
    4.  Paste that same string into your `.env` file.

#### `WHATSAPP_API_TOKEN`
- **Description**: A temporary or permanent access token used to authorize your API calls (like sending messages) to the WhatsApp Business Platform.
- **File & Path**: `.env` -> `WHATSAPP_API_TOKEN`
- **Where to get it**:
    1.  Go to your App's dashboard -> `WhatsApp` -> `API Setup`.
    2.  Under "Access tokens", a temporary access token is provided for testing.
    3.  **Important**: This token expires in 24 hours. For a production app, you would need to generate a permanent token. For a hackathon, the temporary one is usually sufficient.
    4.  Copy this token and paste it into your `.env` file.

#### `WHATSAPP_PHONE_NUMBER_ID`
- **Description**: The unique ID for the phone number you are sending messages from.
- **File & Path**: `.env` -> `WHATSAPP_PHONE_NUMBER_ID`
- **Where to get it**:
    1.  Go to your App's dashboard -> `WhatsApp` -> `API Setup`.
    2.  The Phone Number ID is listed clearly under the "Send and receive messages" section.
    3.  Copy this ID and paste it into your `.env` file.

---

### 3. Gemini API Credentials

To get your Gemini API key, you need a Google Cloud project with the AI Platform APIs enabled. You can get a free key from [Google AI Studio](https://aistudio.google.com/).

#### `GEMINI_API_KEY`
- **Description**: Your secret API key to authenticate requests to the Google Gemini API.
- **File & Path**: `.env` -> `GEMINI_API_KEY`
- **Where to get it**:
    1.  Go to [Google AI Studio](https://aistudio.google.com/).
    2.  Click on "**Get API key**" and follow the instructions to create a new API key in a new or existing Google Cloud project.
    3.  Copy the generated key and paste it into your `.env` file. **Treat this key like a password.**

#### `GEMINI_BASE_URL`
- **Description**: The base URL for the Gemini API. For most use cases, the default value is correct.
- **File & Path**: `.env` -> `GEMINI_BASE_URL`
- **Where to get it**: The standard URL is `https://generativelanguage.googleapis.com/v1beta/models`. You should not need to change this unless you are using a specific regional endpoint or a different version of the API. The value is already provided in `.env.example`.