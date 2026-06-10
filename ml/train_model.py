import os
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib

MODEL_PATH = 'placement_model.pkl'
DATA_PATH = 'dataset.csv'

def generate_synthetic(n=500):
    rng = np.random.RandomState(42)
    cgpa = np.round(rng.uniform(5.0, 10.0, n), 2)
    internships = rng.poisson(1.0, n)
    projects = rng.poisson(2.0, n)
    certifications = rng.poisson(1.0, n)
    coding_score = np.clip((cgpa - 5) * 20 + rng.normal(0, 10, n), 0, 100)
    # Simple rule for placing
    placed = (cgpa > 7.0) | (coding_score > 70) | (internships >= 1)
    df = pd.DataFrame({
        'cgpa': cgpa,
        'internships': internships,
        'projects': projects,
        'certifications': certifications,
        'coding_score': coding_score,
        'placed': placed.astype(int)
    })
    return df


def load_data():
    if os.path.exists(DATA_PATH):
        print('Loading dataset.csv')
        df = pd.read_csv(DATA_PATH)
    else:
        print('No dataset.csv found — generating synthetic dataset')
        df = generate_synthetic(1000)
    return df


def train_and_save():
    df = load_data()
    # Base features; add resume_score and skills_count if present
    features = ['cgpa', 'internships', 'projects', 'certifications', 'coding_score']
    optional = ['resume_score', 'skills_count']
    for f in features + optional:
        if f not in df.columns:
            df[f] = 0
    X = df[features].fillna(0)
    # include optional features if present in df
    for opt in optional:
        if opt in df.columns:
            X[opt] = df[opt].fillna(0)
    y = df['placed'].astype(int) if 'placed' in df.columns else (df['cgpa'] > 7.0).astype(int)

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_train, y_train)

    preds = clf.predict(X_test)
    acc = accuracy_score(y_test, preds)

    joblib.dump(clf, MODEL_PATH)
    print(f'Model trained and saved to {MODEL_PATH} — accuracy: {acc:.3f}')

if __name__ == '__main__':
    train_and_save()
