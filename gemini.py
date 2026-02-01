from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

# --------------------
# CONFIG
# --------------------
API_KEY = "AIzaSyDYVueo_4Km9fybNGGJrN60F0JnZiVOTis"

GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent"
)

app = Flask(__name__)
CORS(app)

# --------------------
# ROUTES
# --------------------
@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message", "").strip()

    if not user_msg:
        return jsonify({"reply": "⚠️ Empty message."})

    payload = {
        "contents": [
            {
                "role": "user",
                "parts": [{"text": user_msg}]
            }
        ]
    }

    try:
        res = requests.post(
            f"{GEMINI_URL}?key={API_KEY}",
            json=payload,
            timeout=20
        )

        data = res.json()

        if "candidates" not in data:
            return jsonify({"reply": f"❌ Gemini error: {data}"})

        reply = data["candidates"][0]["content"]["parts"][0]["text"]
        return jsonify({"reply": reply})

    except Exception as e:
        return jsonify({"reply": f"❌ Server error: {str(e)}"})

# --------------------
# RUN SERVER
# --------------------
if __name__ == "__main__":
    app.run(port=3000, debug=True)
