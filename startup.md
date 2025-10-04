# Startup Guide

This guide provides a complete step-by-step process for setting up and running the Food Analyzer project on your local machine for development and testing.

---

### Step 1: Required Installations

Before you begin, ensure you have the following software installed on your system.

1.  **Node.js**:
    *   **Requirement**: Version 18.x or higher is recommended.
    *   **Check Version**: Open your terminal and run `node -v`.
    *   **Installation**: If you don't have Node.js, download it from the official [Node.js website](https://nodejs.org/).

2.  **npm (Node Package Manager)**:
    *   **Requirement**: npm is installed automatically with Node.js.
    *   **Check Version**: Run `npm -v`.

3.  **ngrok (or another tunneling tool)**:
    *   **Requirement**: This is essential for testing the WhatsApp webhook integration locally. WhatsApp needs a public URL to send notifications to, and `ngrok` creates a secure tunnel from the internet to your local server.
    *   **Installation**: Follow the installation instructions on the [ngrok website](https://ngrok.com/download). After installing, you'll need to authenticate your ngrok agent (the website provides a free auth token).

---

### Step 2: Install Project Dependencies

Navigate to the project's root directory in your terminal and run the following command to install all the required Node.js packages listed in `package.json`.

```bash
npm install
```

---

### Step 3: Set Up Environment Variables

Your application requires secret keys and configuration variables to function.

1.  **Create a `.env` file**:
    Copy the example file to create your local configuration file.

    ```bash
    cp .env.example .env
    ```

2.  **Fill in the values**:
    Open the newly created `.env` file in a text editor. You will see a list of variables that need to be filled in. For a detailed explanation of each variable and where to find its value, please refer to the **`credentials.md`** file in the project root.

---

### Step 4: Run the Application

You can run the server in two modes:

#### A. Development Mode
This mode uses `nodemon` to automatically restart the server whenever you make changes to the source code.

```bash
npm run dev
```

The console will show:
```
Server is running on port 3000.
Make sure your ngrok tunnel is pointing to this port.
```

#### B. Production Mode
This mode runs the server using `node` directly. It's more lightweight and intended for deployment.

```bash
npm start
```

---

### Step 5: Expose Your Local Server with ngrok

To receive webhook events from WhatsApp, you need a public URL.

1.  **Start ngrok**:
    Open a **new terminal window** (leave your server running in the other) and run the following command. Make sure the port number matches the `PORT` in your `.env` file (default is 3000).

    ```bash
    ngrok http 3000
    ```

2.  **Get Your Public URL**:
    `ngrok` will display a session status screen. Look for the `Forwarding` line with an `https` URL. It will look something like this:

    ```
    Forwarding                    https://1a2b-3c4d-5e6f-7g8h.ngrok-free.app -> http://localhost:3000
    ```

3.  **Configure WhatsApp Webhook**:
    *   Go to your Meta App Dashboard -> `WhatsApp` -> `Configuration`.
    *   In the Webhook section, click "Edit".
    *   Paste the `https` URL from ngrok into the "Callback URL" field, and append `/webhook` to it. For example: `https://1a2b-3c4d-5e6f-7g8h.ngrok-free.app/webhook`.
    *   Enter the `WHATSAPP_VERIFY_TOKEN` you set in your `.env` file into the "Verify token" field.
    *   Click "Verify and save". Your terminal running the Node.js app should log "Webhook verified successfully!".

---

### Step 6: Test Using Sample cURL Commands

Before you even send a message from WhatsApp, you can test the core logic of the `/analyze` endpoint directly.

**Test 1: Analyze a Text String**
```bash
curl -X POST http://localhost:3000/analyze \
-H "Content-Type: application/json" \
-d '{
      "text": "a slice of pepperoni pizza",
      "from": "1234567890",
      "user_profile": {
        "allergies": ["dairy"],
        "conditions": ["hypertension"]
      }
    }'
```

**Test 2: Analyze an Image URL (Simulated)**
```bash
curl -X POST http://localhost:3000/analyze \
-H "Content-Type: application/json" \
-d '{
      "image_url": "https://example.com/some-image.jpg",
      "from": "1234567890",
      "user_profile": {
        "allergies": ["peanuts"],
        "medications": ["statins"]
      }
    }'
```

If these commands return `{"ok":true}`, your server is set up correctly. You can now test the full flow by sending a message to your WhatsApp number.