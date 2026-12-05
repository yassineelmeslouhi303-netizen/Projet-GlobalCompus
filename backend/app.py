import os
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from google.genai import types

load_dotenv()
print("Clé trouvée :", bool(os.getenv("GEMINI_API_KEY")))

app = Flask(__name__)
CORS(app)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

SYSTEM_PROMPT = (
    "Tu es l'assistant de GlobalCampus, une plateforme internationale "
    "des établissements d'enseignement supérieur. Tu aides les étudiants "
    "à choisir un pays, une formation, une bourse ou un établissement. "
    "Réponds en français, de façon courte et claire."
     "أنت مساعد GlobalCampus، منصة دولية لمؤسسات التعليم العالي. "
    "تساعد الطلبة على اختيار بلد أو تكوين أو منحة أو مؤسسة. "
    "أجب بالعربية، بشكل موجز وواضح."
     "You are the assistant for GlobalCampus, an international platform "
    "for higher education institutions. You help students choose a country, "
    "a program, a scholarship, or an institution. "
    "Reply in English, briefly and clearly."
)

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    messages = data.get("messages", [])

    if not messages:
        return jsonify({"error": "Aucun message"}), 400

    # Conversion du format React vers le format Gemini
    # (Gemini utilise "model" au lieu de "assistant")
    contenu = [
        types.Content(
            role="user" if m["role"] == "user" else "model",
            parts=[types.Part(text=m["content"])],
        )
        for m in messages
    ]

    try:
        reponse = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=contenu,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                max_output_tokens=2000,
            ),
        )
        return jsonify({"reply": reponse.text})
    except Exception as e:
        print("Erreur :", e)
        return jsonify({"reply": "Désolé, l'assistant est momentanément indisponible."})
        
@app.route("/api/models")
def models():
    return jsonify([m.name for m in client.models.list()])

if __name__ == "__main__":
    app.run(port=5000, debug=True)