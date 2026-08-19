from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)   # barcha manbalardan so'rovlarga ruxsat beradi

DB_PATH = "/app/data/portfolio.db"

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

@app.route("/api/projects")
def get_projects():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM projects ORDER BY id").fetchall()
    conn.close()
    projects = [dict(row) for row in rows]
    return jsonify(projects)

@app.route("/api/contact", methods=["POST"])
def submit_contact():
    data = request.get_json()

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({"error": "Barcha maydonlar to'ldirilishi shart"}), 400

    conn = get_db_connection()
    conn.execute(
        "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
        (name, email, message)
    )
    conn.commit()
    conn.close()

    return jsonify({"status": "Xabar yuborildi"}), 201

@app.route("/api/health")
def health():
    return jsonify({"status": "ishlayapti"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
