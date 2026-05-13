import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv

# Load .env file from the same directory as app.py
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '.env'))

app = Flask(__name__)
CORS(app)

# --- Gemini Setup ---
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY or GEMINI_API_KEY == "paste_your_key_here":
    print("\n" + "="*60)
    print("WARNING: GEMINI_API_KEY is not set!")
    print("   Open server/.env and paste your key.")
    print("   Get a FREE key at: https://aistudio.google.com/app/apikey")
    print("="*60 + "\n")
    model = None
else:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-1.5-flash')
    print("SUCCESS: Gemini AI connected!")

def get_model():
    if model is None:
        return None, "GEMINI_API_KEY not configured. Open server/.env and add your key from https://aistudio.google.com/app/apikey"
    return model, None

# ============================================================
# ROUTES
# ============================================================

@app.route('/')
def home():
    key_status = "configured" if model else "MISSING — add to server/.env"
    return jsonify({
        "message": "EduGPT Backend API is running!",
        "gemini_status": key_status
    })

# --- AI Chat ---
@app.route('/api/chat', methods=['POST'])
def chat():
    m, err = get_model()
    if err:
        # Fallback to Demo Mode
        demo_response = "🤖 **Demo Mode Active**\n\nI am currently running in offline demo mode because the `GEMINI_API_KEY` is not set in your backend configuration.\n\nTo enable my real AI capabilities, please get a free key from Google AI Studio and add it to `server/.env`!"
        return jsonify({"response": demo_response})

    data = request.json
    user_message = data.get('message', '')
    history = data.get('history', [])

    chat_history = []
    for msg in history[:-1]:  # exclude the latest user message
        role = 'user' if msg['role'] == 'user' else 'model'
        chat_history.append({"role": role, "parts": [msg['content']]})

    try:
        session = m.start_chat(history=chat_history)
        response = session.send_message(
            f"You are EduGPT, an expert academic AI tutor. Answer clearly and use Markdown formatting.\n\nStudent Question: {user_message}"
        )
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Quiz Generator ---
@app.route('/api/quiz', methods=['POST'])
def generate_quiz():
    m, err = get_model()
    if err:
        # Fallback to Demo Mode
        import time
        time.sleep(1)
        demo_quiz = [
            {"question": "What is the capital of France?", "options": ["London", "Berlin", "Paris", "Madrid"], "answer": 2},
            {"question": "Which planet is known as the Red Planet?", "options": ["Venus", "Mars", "Jupiter", "Saturn"], "answer": 1},
            {"question": "What is 2 + 2?", "options": ["3", "4", "5", "6"], "answer": 1},
            {"question": "Who painted the Mona Lisa?", "options": ["Van Gogh", "Da Vinci", "Picasso", "Michelangelo"], "answer": 1},
            {"question": "What is the largest ocean on Earth?", "options": ["Atlantic", "Indian", "Arctic", "Pacific"], "answer": 3}
        ]
        return jsonify(demo_quiz)

    data = request.json
    topic = data.get('topic', 'General Knowledge')
    difficulty = data.get('difficulty', 'Medium')

    prompt = f"""You are an expert quiz maker. Generate a quiz on "{topic}" at {difficulty} difficulty.
Return ONLY a valid JSON array (no markdown, no explanation) with exactly 5 objects.
Each object must have:
- "question": a clear question string
- "options": an array of exactly 4 strings
- "answer": an integer 0-3 (index of the correct option)

Example format:
[{{"question":"...", "options":["A","B","C","D"], "answer":0}}]"""

    try:
        response = m.generate_content(prompt)
        content = response.text.strip()
        # Strip markdown code blocks if present
        if content.startswith("```"):
            content = content.split("```")[1]
            if content.startswith("json"):
                content = content[4:]
        content = content.strip()
        quiz_data = json.loads(content)
        return jsonify(quiz_data)
    except json.JSONDecodeError:
        return jsonify({"error": "AI returned invalid JSON. Please try again."}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Notes Generator ---
@app.route('/api/notes', methods=['POST'])
def generate_notes():
    m, err = get_model()
    if err:
        # Fallback to Demo Mode
        demo_notes = "## Demo Notes\n\nThese are simulated notes because the API key is not configured.\n\n### Key Concepts\n- **Concept A**: This is a very important concept.\n- **Concept B**: Remember this for the exam.\n\n### Summary\nThis is a great study session!"
        return jsonify({"notes": demo_notes})

    data = request.json
    topic = data.get('topic', '')
    note_type = data.get('type', 'Summary')

    prompt = f"""You are an expert academic note-maker. Generate {note_type} style notes for the topic: "{topic}".
Use rich Markdown formatting:
- Use ## headings and ### subheadings
- Use bullet points and numbered lists
- **Bold** key terms
- Include definitions, examples, and a final summary
Make it student-friendly and exam-ready."""

    try:
        response = m.generate_content(prompt)
        return jsonify({"notes": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- PDF Summarizer ---
@app.route('/api/summary', methods=['POST'])
def summarize_pdf():
    m, err = get_model()
    if err:
        # Fallback to Demo Mode
        demo_summary = "## Demo PDF Summary\n\nThis is a simulated summary because the API key is not configured.\n\n- The uploaded document appears to be about a specific topic.\n- It contains multiple sections of detailed text.\n- Please configure your API key for real summaries."
        return jsonify({"summary": demo_summary})

    data = request.json
    text_content = data.get('text', '')

    prompt = f"""You are an expert academic summarizer. Analyze the following text from a PDF document and provide:
1. A brief overview
2. Key takeaways (as bullet points)
3. Important definitions or concepts
4. A conclusion

Use Markdown formatting. Be concise but thorough.

TEXT:
{text_content[:4000]}"""  # Limit to 4000 chars to avoid token limits

    try:
        response = m.generate_content(prompt)
        return jsonify({"summary": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Study Planner / Roadmap ---
@app.route('/api/planner', methods=['POST'])
def create_roadmap():
    m, err = get_model()
    if err:
        # Fallback to Demo Mode
        demo_roadmap = "## Demo Study Roadmap\n\n### Day 1\n- Introduction to the topic.\n- Read chapters 1-3.\n\n### Day 2\n- Deep dive into core concepts.\n- Complete practice exercises.\n\n*Configure your API key for real generated plans.*"
        return jsonify({"roadmap": demo_roadmap})

    data = request.json
    goal = data.get('goal', 'General Study')
    duration = data.get('duration', '1 week')

    prompt = f"""Create a detailed study roadmap for: "{goal}". Duration: {duration}.
Use Markdown with:
- Daily breakdown (Day 1, Day 2, etc.)
- Specific topics to cover each day
- Resources to use (books, websites, videos)
- Practice tasks and milestones
- Tips for staying consistent"""

    try:
        response = m.generate_content(prompt)
        return jsonify({"roadmap": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- Coursepack Parser ---
@app.route('/api/parse-coursepack', methods=['POST'])
def parse_coursepack():
    m, err = get_model()
    if err:
        # Fallback to Demo Mode
        import time
        time.sleep(1.5) # Simulate processing time
        demo_courses = [
            {"name": "Advanced Data Structures", "subject": "Computer Science", "color": "bg-indigo-500"},
            {"name": "Quantum Mechanics I", "subject": "Physics", "color": "bg-purple-500"},
            {"name": "Macroeconomics", "subject": "Economics", "color": "bg-emerald-500"},
            {"name": "World History: 20th Century", "subject": "History", "color": "bg-amber-500"}
        ]
        return jsonify(demo_courses)

    data = request.json
    text_content = data.get('text', '')

    prompt = f"""You are an expert academic administrator. Extract all course names and their subjects from the following university coursepack text.
Return ONLY a valid JSON array of objects.
Each object MUST have:
- "name": full name of the course
- "subject": the department or subject area
- "color": choose one valid Tailwind color class from [bg-blue-500, bg-purple-500, bg-green-500, bg-indigo-500, bg-rose-500, bg-amber-500, bg-cyan-500, bg-teal-500]

Example format:
[
  {{"name": "Intro to AI", "subject": "Computer Science", "color": "bg-indigo-500"}},
  {{"name": "Macroeconomics", "subject": "Economics", "color": "bg-blue-500"}}
]

TEXT:
{text_content[:6000]}"""

    try:
        response = m.generate_content(prompt)
        content = response.text.strip()
        if content.startswith("```"):
            content = content.split("```")[1]
            if content.startswith("json"):
                content = content[4:]
        content = content.strip()
        courses = json.loads(content)
        return jsonify(courses)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ============================================================

if __name__ == '__main__':
    app.run(debug=True, port=5000)
