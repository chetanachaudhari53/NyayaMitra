# NyayaMitra - AI-Powered Legal Assistant

A comprehensive legal assistance platform that provides AI-powered legal guidance, connects users with verified lawyers, and offers multilingual support for Indian legal matters.

## Features

- **AI-Powered Chat**: Get instant legal answers in English, Hindi, and Marathi
- **Document Analysis**: Upload and analyze legal documents (PDF, DOCX, images)
- **Lawyer Network**: Connect with verified lawyers across India
- **Legal Database**: Search through Indian laws and regulations
- **Multilingual Support**: Full support for English, Hindi, and Marathi
- **Real-time Chat**: Connect with lawyers for direct consultation

## Tech Stack

### Frontend

- React 19.1.1
- Vite 7.1.11
- Tailwind CSS 4.1.12
- Framer Motion 12.23.12
- React Router DOM 7.8.1
- Axios 1.11.0

### Backend

- Node.js
- Express.js 4.21.2
- MongoDB 8.17.2
- Socket.io 4.8.1
- Google Generative AI 0.24.1
- JWT Authentication
- Multer for file uploads

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Google Gemini API key (optional, for AI features)

## Installation

### Backend Setup

1. Navigate to the backend directory:

```bash
cd NyayaMitra-main/NyayaMitra-main/Backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the Backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/NyayaMitra
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

4. Start the backend server:

```bash
npm start
```

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd NyayaMitra-main/NyayaMitra-main/FrontEnd
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Usage

1. **Sign Up**: Create an account as either a user or lawyer
2. **AI Chat**: Ask legal questions and get instant AI-powered responses
3. **Document Upload**: Upload legal documents for analysis
4. **Find Lawyers**: Browse and connect with verified lawyers
5. **Legal Search**: Search through Indian laws and regulations

## API Endpoints

### Authentication

- `POST /users/signup` - User registration
- `POST /users/login` - User login
- `GET /users/auth/me` - Get current user
- `POST /users/auth/logout` - User logout

### Chat

- `POST /chat/start` - Start a new chat
- `POST /chat/:chatId/message` - Send a message
- `POST /chat/:chatId/upload` - Upload a document
- `GET /chat/:chatId` - Get chat details

### Lawyers

- `GET /users/lawyers` - Get verified lawyers
- `POST /connections/request` - Request lawyer connection
- `GET /connections/mine` - Get user connections

### Laws

- `GET /laws/search` - Search laws
- `GET /laws/:id` - Get specific law

## Environment Variables

### Backend (.env)

- `MONGODB_URI`: MongoDB connection string
- `GEMINI_API_KEY`: Google Gemini API key (optional)
- `PORT`: Server port (default: 3000)
- `FRONTEND_URL`: Frontend URL for CORS

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@nyayamitra.com or create an issue in the repository.

## Roadmap

- [ ] Mobile app development
- [ ] Advanced AI features
- [ ] Payment integration
- [ ] Video consultation
- [ ] Legal document generation
- [ ] Court case tracking

