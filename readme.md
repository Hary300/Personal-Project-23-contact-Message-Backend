# 📩 Contact Message API

Backend REST API untuk mengelola pesan kontak (contact form) menggunakan Node.js, Express, MongoDB.

# 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- Zod (validation)
- dotenv
- cors

# 📦 Installation

Clone repo ini:

git clone https://github.com/Hary300/Personal-Project-23-Contact-Message-Backend

Masuk ke folder project:

```
cd Personal-Project-23-Contact-Message-Backend
```

Install dependencies:

```
npm install
```

# ⚙️ Environment Variables

Buat file .env di root project:

```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

# ▶️ Running the Server

Development

```
npm run dev
```

Production

```
npm start
```

📡 API Endpoints
➤ Create Contact Message

```
POST /contact_messages
```

Body:

```json
{
  "firstName": "John",
  "lastName": "Smith",
  "email": "John@mail.com",
  "message": "How are you?"
}
```

Response:

```json
{
  "success": true,
  "message": "New message added",
  "data": "newMessage"
}
```

➤ Get All Messages

```
GET /contact_messages
```

🧪 Example Usage (Frontend)

```js
fetch('https://your-api-url.com/contact_messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    firstName: 'John',
    lastName: 'Smith',
    email: 'john@email.com',
    message: 'How are you?',
  }),
});
```

# 🌐 Deployment

Backend ini bisa di-deploy menggunakan:

```
Render
Railway
Fly.io
```

# 🔒 CORS Setup

Pastikan frontend kamu diizinkan:

```js
import cors from 'cors';

app.use(
  cors({
    origin: 'https://your-frontend.vercel.app',
  })
);
```
