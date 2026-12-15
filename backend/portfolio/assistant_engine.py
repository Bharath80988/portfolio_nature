import difflib
import json
import math
import re
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

from django.conf import settings
from .models import Education, Experience, KnowledgeChunk, Profile, Project, SkillDomain

TOKEN_RE = re.compile(r'[a-z0-9]+')
INDEX_PATH = Path(getattr(settings, 'DATA_DIR', settings.BASE_DIR)) / 'portfolio_slm_index.json'

OUT_OF_SCOPE_KEYWORDS = (
    'write code',
    'write a',
    'weather',
    'recipe',
    'joke',
    'poem',
    'help me debug',
)

SKILL_ALIASES = {
    'springboot': 'spring boot',
    'sringboot': 'spring boot',
    'spring': 'spring boot',
    'reactjs': 'react',
    'nextjs': 'next.js',
    'nodejs': 'node.js',
    'expressjs': 'express.js',
    'drf': 'django rest framework',
    'postgres': 'sql',
    'postgresql': 'sql',
    'tailwindcss': 'tailwind css',
}

COMMON_TECH_CATALOG = [
    'java', 'python', 'javascript', 'typescript', 'django', 'django rest framework',
    'spring boot', 'express.js', 'node.js', 'react', 'angular', 'vue', 'next.js',
    'tailwind css', 'mysql', 'mongodb', 'sql', 'docker', 'aws', 'gcp', 'livekit',
    'flask', 'fastapi', 'git', 'github actions', 'postman', 'rest api',
]

CAPABILITY_INTENT_MARKERS = (
    'can he', 'able to', 'handle', 'build a project', 'wanna build',
    'want to build', 'hire', 'work with', 'capable', 'fit for',
)


def _tokenize(text: str) -> list[str]:
    words = TOKEN_RE.findall(text.lower())
    bigrams = [f'{words[i]}_{words[i + 1]}' for i in range(len(words) - 1)]
    return words + bigrams


def _normalize_query(text: str) -> str:
    normalized = text.lower()
    for typo, canonical in SKILL_ALIASES.items():
        normalized = re.sub(rf'\b{re.escape(typo)}\b', canonical, normalized)

    words = TOKEN_RE.findall(normalized)
    corrected = []
    for w in words:
        if len(w) >= 5 and w not in COMMON_TECH_CATALOG:
            matches = difflib.get_close_matches(w, [t for t in COMMON_TECH_CATALOG if ' ' not in t], n=1, cutoff=0.78)
            corrected.append(matches[0] if matches else w)
        else:
            corrected.append(w)
    return ' '.join(corrected)


def _analyze_capability_query(normalized_lower: str) -> dict | None:
    """Handle 'can he build a project with X and Y?' questions against verified DB skills."""
    if not any(marker in normalized_lower for marker in CAPABILITY_INTENT_MARKERS):
        return None

    mentioned = [tech for tech in COMMON_TECH_CATALOG if tech in normalized_lower]
    if not mentioned:
        return None

    db_skills_raw = []
    for domain in SkillDomain.objects.all():
        db_skills_raw.extend(domain.skills or [])
    db_skills_text = ' '.join(db_skills_raw).lower()

    confirmed = []
    adjacent = []
    for tech in mentioned:
        if tech in db_skills_text or (tech == 'rest api' and 'rest' in db_skills_text):
            confirmed.append(tech.title())
        else:
            adjacent.append(tech.title())

    if not confirmed and not adjacent:
        return None

    parts = []
    if confirmed:
        parts.append(
            f"Yes — Bharath has hands-on experience with {', '.join(confirmed)} "
            f"(alongside his core backend stack in Java, Python, Django, DRF, and REST APIs)."
        )
    if adjacent:
        parts.append(
            f"Note: {', '.join(adjacent)} is not listed in his current portfolio, as his "
            f"frontend work is in React.js, JavaScript, and Tailwind CSS — though he can adapt "
            f"quickly given his Java/JS and API background."
        )

    return {
        'state': 'EXPLAINING',
        'text': ' '.join(parts),
        'source': 'Capability & Stack Fit',
    }


def _analyze_collection_query(normalized_lower: str) -> dict | None:
    """Handle broad questions about all projects, all experiences, or full stack."""
    asks_all_projects = (
        any(w in normalized_lower for w in ('project', 'projects', 'built', 'portfolio', 'repos', 'github'))
        and not any(
            spec in normalized_lower
            for spec in ('predictive', 'maintenance', 'recaptcha', 'captcha', 'nexus', 'energygrid', 'researchos', 'rag')
        )
    )
    if asks_all_projects:
        projects = Project.objects.all()
        if projects.exists():
            summaries = [
                f"• {p.title} ({', '.join(p.tech_tags or [])}): {p.short_summary}"
                for p in projects
            ]
            return {
                'state': 'EXPLAINING',
                'text': f"Bharath has built {projects.count()} core projects:\n" + '\n'.join(summaries),
                'source': 'All Projects',
            }

    asks_all_exp = (
        any(w in normalized_lower for w in ('experience', 'experiences', 'intern', 'internship', 'work history', 'worked'))
        and not any(spec in normalized_lower for spec in ('securekloud', 'ziloy', 'livekit', 'ashok', 'leyland'))
    )
    if asks_all_exp:
        exps = Experience.objects.filter(is_placeholder=False)
        if exps.exists():
            lines = [
                f"• {e.role} at {e.company} ({e.period}): {e.responsibilities}"
                for e in exps
            ]
            return {
                'state': 'EXPLAINING',
                'text': "Bharath's industry experience:\n" + '\n'.join(lines),
                'source': 'All Experience',
            }

    return None


def _build_live_documents() -> list[dict]:
    """Collect all grounded documents from SQLite portfolio models."""
    docs = []

    for chunk in KnowledgeChunk.objects.all():
        docs.append({
            'topic': chunk.topic,
            'keywords': [k.lower() for k in (chunk.keywords or [])],
            'text': f'{chunk.topic} {" ".join(chunk.keywords or [])} {chunk.answer}',
            'answer': chunk.answer,
            'state': chunk.state,
        })

    profile = Profile.objects.first()
    if profile:
        docs.append({
            'topic': 'Profile & Bio',
            'keywords': ['who is bharath', 'about', 'bharath', 'location', 'chennai', 'role', 'bio'],
            'text': f'{profile.name} {profile.role} {profile.location} {profile.hero_subheadline} {profile.intro_body}',
            'answer': (
                f'{profile.name} is a {profile.role} based in {profile.location}. '
                f'{profile.intro_body}'
            ),
            'state': 'EXPLAINING',
        })

    for edu in Education.objects.all():
        docs.append({
            'topic': 'Education',
            'keywords': ['study', 'education', 'college', 'degree', 'cgpa', 'b.tech', 'joseph', 'school'],
            'text': f'{edu.degree} {edu.institution} {edu.graduation_year} {edu.cgpa} {edu.summary}',
            'answer': (
                f'He is pursuing {edu.degree} at {edu.institution} '
                f'(graduating {edu.graduation_year}, CGPA: {edu.cgpa}). {edu.summary}'
            ),
            'state': 'EXPLAINING',
        })

    for proj in Project.objects.all():
        tags = ', '.join(proj.tech_tags or [])
        docs.append({
            'topic': f'Project: {proj.title}',
            'keywords': [
                proj.title.lower(),
                proj.slug.lower(),
                *proj.title.lower().split(),
                *[t.lower() for t in (proj.tech_tags or [])],
            ],
            'text': (
                f'{proj.title} {proj.category} {proj.short_summary} {proj.problem} '
                f'{proj.what_i_built} {proj.key_decisions} {tags}'
            ),
            'answer': (
                f'{proj.title} [{tags}]: {proj.short_summary} '
                f'Problem: {proj.problem} Solution: {proj.what_i_built} '
                f'Repo: {proj.github_url}'
            ),
            'state': 'EXPLAINING',
        })

    for exp in Experience.objects.filter(is_placeholder=False):
        tags = ', '.join(exp.tech_tags or [])
        docs.append({
            'topic': f'Experience: {exp.company}',
            'keywords': ['intern', 'internship', 'experience', exp.company.lower(), exp.role.lower(), 'django'],
            'text': f'{exp.role} {exp.company} {exp.team} {exp.responsibilities} {tags}',
            'answer': (
                f'Bharath worked as a {exp.role} at {exp.company} ({exp.team}), '
                f'working with {tags}. {exp.responsibilities}'
            ),
            'state': 'EXPLAINING',
        })

    domains = SkillDomain.objects.all()
    if domains.exists():
        all_skills = []
        for d in domains:
            all_skills.extend(d.skills or [])
        docs.append({
            'topic': 'Technical Stack',
            'keywords': ['technolog', 'skill', 'stack', 'python', 'django', 'java', 'react', 'docker', 'aws', 'spring boot'],
            'text': ' '.join(all_skills),
            'answer': f'His technical stack includes {", ".join(all_skills[:14])}.',
            'state': 'EXPLAINING',
        })

    return docs


def train_portfolio_slm() -> dict:
    """
    Train/rebuild the persisted TF-IDF + n-gram portfolio SLM index from SQLite
    and write it to portfolio_slm_index.json.
    """
    docs = _build_live_documents()
    total_docs = len(docs)
    tokenized_docs = [_tokenize(d['text']) for d in docs]

    df = Counter()
    for tokens in tokenized_docs:
        for tok in set(tokens):
            df[tok] += 1

    idf = {
        tok: math.log((total_docs + 1) / (freq + 0.5)) + 1.0
        for tok, freq in df.items()
    }

    indexed_docs = []
    for doc, tokens in zip(docs, tokenized_docs):
        tf = Counter(tokens)
        vec = {tok: count * idf[tok] for tok, count in tf.items()}
        norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
        indexed_docs.append({
            'topic': doc['topic'],
            'keywords': doc['keywords'],
            'answer': doc['answer'],
            'state': doc['state'],
            'vec': vec,
            'norm': norm,
        })

    payload = {
        'trained_at': datetime.now(timezone.utc).isoformat(),
        'num_documents': total_docs,
        'vocab_size': len(idf),
        'idf': idf,
        'documents': indexed_docs,
    }
    INDEX_PATH.write_text(json.dumps(payload), encoding='utf-8')
    return {
        'trained_at': payload['trained_at'],
        'num_documents': payload['num_documents'],
        'vocab_size': payload['vocab_size'],
    }


def get_slm_status() -> dict:
    """Return metadata about the currently trained SLM index."""
    if not INDEX_PATH.exists():
        return train_portfolio_slm()
    data = json.loads(INDEX_PATH.read_text(encoding='utf-8'))
    return {
        'trained_at': data.get('trained_at'),
        'num_documents': data.get('num_documents', 0),
        'vocab_size': data.get('vocab_size', 0),
    }


def _load_index() -> dict:
    if not INDEX_PATH.exists():
        train_portfolio_slm()
    return json.loads(INDEX_PATH.read_text(encoding='utf-8'))


def answer_portfolio_question(query: str) -> dict:
    """Answer user questions using capability-fit reasoning + trained TF-IDF SLM index."""
    cleaned = (query or '').strip()
    if not cleaned:
        return {
            'state': 'WELCOME',
            'text': "Ask me anything about Bharath's background, education, projects, or internships.",
            'source': 'Studio Guide',
        }

    normalized = _normalize_query(cleaned)
    if any(phrase in normalized for phrase in OUT_OF_SCOPE_KEYWORDS):
        return {
            'state': 'IDLE',
            'text': (
                "I'm focused on answering questions about Bharath and his portfolio. "
                "Try asking about his projects, SecureKloud, Ashok Leyland, or backend stack."
            ),
            'source': 'Scope Guard',
        }

    # Check if the user is asking whether Bharath can handle a specific project/tech stack
    fit_reply = _analyze_capability_query(normalized)
    if fit_reply:
        return fit_reply

    # Check broad collection queries (all projects / all experience)
    collection_reply = _analyze_collection_query(normalized)
    if collection_reply:
        return collection_reply

    index = _load_index()
    docs = index.get('documents', [])
    idf = index.get('idf', {})
    if not docs:
        return {
            'state': 'IDLE',
            'text': "I don't have portfolio records trained yet. Open /studio to add details and train the SLM.",
            'source': 'Empty Index',
        }

    q_tokens = _tokenize(normalized)
    q_tf = Counter(q_tokens)
    q_vec = {tok: count * idf.get(tok, 1.0) for tok, count in q_tf.items()}
    q_norm = math.sqrt(sum(v * v for v in q_vec.values())) or 1.0

    best_score = 0.0
    best_doc = None

    for doc in docs:
        kw_bonus = sum(0.35 for kw in doc.get('keywords', []) if kw in normalized)
        doc_vec = doc.get('vec', {})
        dot = sum(q_val * doc_vec.get(tok, 0.0) for tok, q_val in q_vec.items())
        cosine = dot / (q_norm * (doc.get('norm') or 1.0))
        score = cosine + kw_bonus

        if score > best_score:
            best_score = score
            best_doc = doc

    if best_doc and best_score >= 0.15:
        return {
            'state': best_doc['state'],
            'text': best_doc['answer'],
            'source': best_doc['topic'],
        }

    return {
        'state': 'IDLE',
        'text': "I don't have that specific detail about Bharath yet. Feel free to reach out to him at bharath622005@gmail.com.",
        'source': 'Fallback',
    }
