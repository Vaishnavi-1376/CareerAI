import os
import joblib
import numpy as np
from typing import Dict, Any

MODEL_PATH = 'placement_model.pkl'

def load_model(path=MODEL_PATH):
    if os.path.exists(path):
        return joblib.load(path)
    return None

def predict_from_features(features: Dict[str, Any], model=None):
    # features expected: {'cgpa':float, 'skills_count':int, 'projects':int, 'internships':int, 'certifications':int, 'resume_score':float}
    m = model or load_model()
    cgpa = float(features.get('cgpa', 0))
    internships = int(features.get('internships', 0))
    projects = int(features.get('projects', 0))
    certifications = int(features.get('certifications', 0))
    coding_score = float(features.get('coding_score', max(0, min(100, (cgpa - 5) * 20))))
    X = np.array([[cgpa, internships, projects, certifications, coding_score]])
    if m is not None:
        try:
            if hasattr(m, 'predict_proba'):
                prob = m.predict_proba(X)[0][1]
            else:
                prob = float(m.predict(X)[0])
            placement_probability = int(round(prob * 100))
        except Exception as e:
            # fallback heuristic
            placement_probability = min(int(round(cgpa*20 + (features.get('skills_count',0))*5 + projects*5)), 99)
    else:
        placement_probability = min(int(round(cgpa*20 + (features.get('skills_count',0))*5 + projects*5)), 99)

    status = 'High' if placement_probability > 75 else ('Medium' if placement_probability > 50 else 'Low')
    return {'placementProbability': placement_probability, 'status': status}

if __name__ == '__main__':
    # quick CLI test
    import json, sys
    model = load_model()
    sample = {'cgpa':8.2, 'skills_count':5, 'projects':2, 'internships':1, 'certifications':1}
    print('Using model:', bool(model))
    print(json.dumps(predict_from_features(sample, model), indent=2))
