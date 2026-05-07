# Server (Express)

This folder contains the Express backend for the portfolio. It exposes `/api/contact` for contact form submissions.

Environment variables: see `.env.example`.

Gmail delivery requires a Google App Password, not your normal Gmail password.
Create one in Google Account settings after enabling 2-step verification, then place the 16-character value in `EMAIL_PASS`.

Run locally:

```bash
cd server
npm install
npm run dev
```

Postman test:

1. Method: `POST`
2. URL: `http://localhost:5000/api/contact`
3. Headers: `Content-Type: application/json`
4. Body:

```json
{
	"name": "Test User",
	"email": "test@example.com",
	"message": "Hello from Postman"
}
```

Expected response:

```json
{
	"message": "Message submitted successfully",
	"emailSent": true
}
```
