import os
import re
from collections import Counter

# Minimal resume parser that works on plain text. For PDFs, convert to text
# externally or extend this with pdfminer / pdfplumber if available.

COMMON_SKILLS = [
    'python','java','c++','c','javascript','react','nodejs','node','mongodb','sql','docker','kubernetes',
    'machine learning','data science','pandas','numpy','tensorflow','pytorch','aws','azure','git',
    'system design','algorithms','dsA','docker','spring','django'
]

def load_text(path):
    path = os.path.abspath(path)
    if not os.path.exists(path):
        raise FileNotFoundError(path)
    ext = os.path.splitext(path)[1].lower()
    if ext == '.txt':
        with open(path, 'r', encoding='utf8', errors='ignore') as f:
            return f.read()
    # For PDFs or DOCX, user may extend parser; fallback: try to read as text
    with open(path, 'r', encoding='utf8', errors='ignore') as f:
        return f.read()

def extract_skills(text):
    t = text.lower()
    found = set()
    for s in COMMON_SKILLS:
        if s in t:
            found.add(s)
    # try to also extract camelCase / PascalCase tokens
    tokens = re.findall(r"[A-Za-z]{2,}", text)
    token_counts = Counter([tok.lower() for tok in tokens])
    # return sorted by commonness
    return sorted(found, key=lambda x: (-token_counts.get(x.split()[0],0), x))

def compute_resume_score(text, skills=None):
    # heuristic scoring: length, skills, keywords
    if not text:
        return 0
    words = re.findall(r"\w+", text)
    wcount = len(words)
    length_score = min(30, wcount / 50)  # up to 30 points
    skills = skills or extract_skills(text)
    skills_score = min(40, len(skills) * 8)  # up to 40
    keywords = ['project','internship','responsible','designed','implemented','developed']
    keyword_matches = sum(1 for k in keywords if k in text.lower())
    keyword_score = min(30, keyword_matches * 6)
    total = int(round(length_score + skills_score + keyword_score))
    return max(0, min(100, total))

def parse_resume_text(text):
    skills = extract_skills(text)
    score = compute_resume_score(text, skills)
    return {
        'text': text,
        'extracted_skills': skills,
        'resume_score': score,
        'skills_count': len(skills)
    }

def parse_file(path):
    text = load_text(path)
    return parse_resume_text(text)

if __name__ == '__main__':
    import sys
    if len(sys.argv) < 2:
        print('Usage: python resume_parser.py resume.txt')
        sys.exit(1)
    out = parse_file(sys.argv[1])
    print('Extracted skills:', out['extracted_skills'])
    print('Resume score:', out['resume_score'])
