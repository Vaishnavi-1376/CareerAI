# ML Service

This is a minimal Flask scaffold that provides a `/predict` endpoint for placement probability.

To run locally:

```bash
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
python app.py
```

The endpoint expects JSON with fields: `cgpa`, `skills` (array), `projects` (array), `internships` (array).
It will load `placement_model.pkl` if present and use it to return a placement probability.

Files:
- `train_model.py` — trains a RandomForest on `dataset.csv` or synthetic data and writes `placement_model.pkl`.
- `app.py` — Flask server exposing `/predict` which uses the trained model when available.
- `resume_parser.py` — minimal text-based resume parser (extracts skills, computes a heuristic resume score).
- `predict.py` — helper CLI to run model predictions from feature dicts (uses `placement_model.pkl`).

Notes:
- The `resume_parser` is a text-first parser. For PDF/DOCX support add `pdfplumber` or `python-docx` and extend `load_text()`.
- Start the service with `python app.py` (default port 5001). Backend can POST to `http://localhost:5001/predict`.
