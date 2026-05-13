# EduGPT - AI Powered Education Platform

EduGPT is a modern, futuristic AI-driven learning assistant designed to help students master any subject. It features doubt solving, notes generation, quiz generation, study planning, and PDF summarization.

## 🚀 Features
- **AI Chat Assistant:** Real-time academic doubt solving.
- **Smart Notes Generator:** Transform topics into organized revision notes.
- **AI Quiz Generator:** Test yourself with auto-generated MCQs.
- **PDF Summarizer:** Extract key insights from long PDF documents.
- **Study Planner:** AI-driven roadmaps and task tracking.
- **Futuristic UI:** Glassmorphism, dark mode, and smooth animations.

## 🛠️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Python Flask
- **AI:** Google Gemini Pro API
- **HTTP Client:** Axios

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- Google Gemini API Key

### Frontend Setup
1. Navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Backend Setup
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set your environment variables in `.env`:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```
5. Run the Flask server:
   ```bash
   python app.py
   ```

## 📄 License
MIT License. Created for educational purposes.
