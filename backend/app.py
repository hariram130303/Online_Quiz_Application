from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3, os, random

# --- Database Setup ---
DB = os.path.join(os.path.dirname(__file__), "quiz.db")

def ensure_db():
    """Ensures the database exists and is populated."""
    if not os.path.exists(DB):
        sql_file = os.path.join(os.path.dirname(__file__), "quiz.sql")
        with open(sql_file, "r", encoding="utf-8") as f:
            sql = f.read()
        conn = sqlite3.connect(DB)
        cur = conn.cursor()
        cur.executescript(sql)
        conn.commit()
        conn.close()

# --- Flask App Initialization ---
app = Flask(__name__)
CORS(app)
ensure_db()

# --- Helper Functions ---
def get_db_conn():
    """Returns a database connection object."""
    conn = sqlite3.connect(DB)
    # Return rows as dictionaries instead of tuples
    conn.row_factory = sqlite3.Row
    return conn

# --- Public API Endpoints (For Quiz Takers) ---

@app.route("/questions")
def get_random_questions():
    """
    (MODIFIED)
    Fetches a random selection of questions.
    Accepts a 'limit' query parameter to specify the number of questions.
    Defaults to 8 questions if the parameter is not provided.
    """
    # Get the 'limit' query parameter, default to 8 if not present or invalid
    try:
        num_questions = int(request.args.get('limit', 8))
    except ValueError:
        num_questions = 8
        
    conn = get_db_conn()
    cur = conn.cursor()
    # Select only the columns needed for the quiz
    cur.execute("SELECT id, text, option1, option2, option3, option4 FROM questions")
    rows = cur.fetchall()
    conn.close()

    # Randomly sample the questions based on the limit
    if len(rows) <= num_questions:
        selected_rows = rows
    else:
        selected_rows = random.sample(rows, num_questions)

    questions = []
    for r in selected_rows:
        questions.append({
            "id": r["id"],
            "text": r["text"],
            "options": [r["option1"], r["option2"], r["option3"], r["option4"]]
        })
    return jsonify(questions)

@app.route("/submit", methods=["POST"])
def submit_answers():
    """
    (UNCHANGED)
    Receives user answers, calculates the score, and returns results.
    """
    data = request.get_json(force=True)
    user_answers = data.get("answers", {})  # expecting {"1":2, "2":3}
    
    conn = get_db_conn()
    cur = conn.cursor()
    cur.execute("SELECT id, correct_option FROM questions")
    rows = cur.fetchall()
    conn.close()

    correct_map = {r["id"]: r["correct_option"] for r in rows}
    score = 0
    details = {}
    for qid_s, ans in user_answers.items():
        try:
            qid = int(qid_s)
        except:
            continue
        correct = correct_map.get(qid)
        is_correct = (ans == correct)
        if is_correct:
            score += 1
        details[str(qid)] = {"correct_option": correct, "your_answer": ans, "is_correct": is_correct}

    total_questions = len(details)
    return jsonify({"score": score, "details": details, "total": total_questions})

# --- Admin API Endpoints (For Managing Questions) ---

@app.route("/admin/questions", methods=["POST"])
def add_question():
    """
    (NEW)
    Adds a new question to the database.
    Expects a JSON body with 'text', 'options' (a list of 4), and 'correct_option' (1-4).
    """
    data = request.get_json(force=True)
    # Basic validation
    if not all(k in data for k in ["text", "options", "correct_option"]) or len(data["options"]) != 4:
        return jsonify({"error": "Missing or invalid fields"}), 400

    conn = get_db_conn()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO questions (text, option1, option2, option3, option4, correct_option) VALUES (?, ?, ?, ?, ?, ?)",
        (data["text"], data["options"][0], data["options"][1], data["options"][2], data["options"][3], data["correct_option"])
    )
    new_id = cur.lastrowid
    conn.commit()
    conn.close()
    
    return jsonify({"message": "Question added successfully", "id": new_id}), 201

@app.route("/admin/question/<int:qid>", methods=["GET", "PUT", "DELETE"])
def manage_question(qid):
    """
    (NEW)
    A single endpoint to Get, Update, or Delete a specific question by its ID.
    """
    conn = get_db_conn()
    cur = conn.cursor()

    # First, check if the question exists
    cur.execute("SELECT * FROM questions WHERE id = ?", (qid,))
    question = cur.fetchone()
    
    if question is None:
        conn.close()
        return jsonify({"error": "Question not found"}), 404

    # --- Handle PUT Request (Update) ---
    if request.method == "PUT":
        data = request.get_json(force=True)
        if not all(k in data for k in ["text", "options", "correct_option"]) or len(data["options"]) != 4:
            conn.close()
            return jsonify({"error": "Missing or invalid fields"}), 400
        
        cur.execute(
            """UPDATE questions SET text=?, option1=?, option2=?, option3=?, option4=?, correct_option=?
               WHERE id = ?""",
            (data["text"], data["options"][0], data["options"][1], data["options"][2], data["options"][3], data["correct_option"], qid)
        )
        conn.commit()
        conn.close()
        return jsonify({"message": f"Question {qid} updated successfully"})

    # --- Handle DELETE Request ---
    if request.method == "DELETE":
        cur.execute("DELETE FROM questions WHERE id = ?", (qid,))
        conn.commit()
        conn.close()
        return jsonify({"message": f"Question {qid} deleted successfully"})

    # --- Handle GET Request (Default) ---
    conn.close()
    return jsonify({
        "id": question["id"],
        "text": question["text"],
        "options": [question["option1"], question["option2"], question["option3"], question["option4"]],
        "correct_option": question["correct_option"]
    })

# --- Main Execution ---
if __name__ == "__main__":
    app.run(debug=True, port=5000)