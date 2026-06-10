from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import numpy as np

app = Flask(__name__)
CORS(app)

MODEL_PATH = 'placement_model.pkl'
model = None
if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
        print('Loaded placement model from', MODEL_PATH)
    except Exception as e:
        print('Failed to load model:', e)


@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json() or {}
    try:
        cgpa = float(data.get('cgpa', 0))
    except Exception:
        cgpa = 0.0
    skills = data.get('skills', []) or []
    projects = data.get('projects', []) or []
    internships = data.get('internships', []) or []

    # If a trained model is present, use it
    if model is not None:
        # Model expects features: ['cgpa', 'internships', 'projects', 'certifications', 'coding_score']
        # We approximate certifications and coding_score from available data
        certifications = data.get('certifications', 0) or 0
        coding_score = data.get('coding_score')
        if coding_score is None:
            coding_score = max(0, min(100, (cgpa - 5) * 20))

        X = np.array([[cgpa, len(internships), len(projects), certifications, coding_score]])
        try:
            if hasattr(model, 'predict_proba'):
                prob = model.predict_proba(X)[0][1]
                placement_probability = int(round(prob * 100))
            else:
                placement_probability = int(round(model.predict(X)[0] * 100))
        except Exception as e:
            print('Model prediction error:', e)
            placement_probability = min(int(round(cgpa * 20 + len(skills)*5 + len(projects)*5)), 99)
    else:
        # Simple heuristic fallback
        score = cgpa * 20
        score += len(skills) * 5
        score += len(projects) * 5
        score += len(internships) * 3
        placement_probability = min(int(round(score)), 99)

    if placement_probability > 75:
        status = 'High'
    elif placement_probability > 50:
        status = 'Medium'
    else:
        status = 'Low'

    return jsonify({
        'placementProbability': placement_probability,
        'status': status
    })


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
