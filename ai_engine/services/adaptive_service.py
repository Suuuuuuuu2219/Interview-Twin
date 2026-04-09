import random

QUESTION_BANK = {
    "software engineer": {
        "easy": [
            "What is Object-Oriented Programming (OOP) and what are its four main principles?",
            "Can you explain what an API is and provide a simple example of how it works?",
            "What is version control, and why is it important in software development?"
        ],
        "medium": [
            "Explain the concept of RESTful architecture. What makes an API truly RESTful?",
            "Describe a time you had to implement caching to improve application performance. What strategies did you use?",
            "Explain the difference between highly cohesive and loosely coupled systems."
        ],
        "hard": [
            "How would you design a rate limiter for a high-traffic microservice architecture?",
            "Explain the CAP theorem and describe a time you had to make a trade-off between Consistency and Availability.",
            "Walk me through how you would architect a horizontally scalable database system to handle massive synchronous spikes."
        ]
    },
    "data analyst": {
        "easy": [
            "What is the difference between a LEFT JOIN and an INNER JOIN in SQL?",
            "Explain what p-value means in the context of statistical hypothesis testing.",
            "How do you handle missing or NULL data in a dataset before beginning analysis?"
        ],
        "medium": [
            "Describe a time you used data visualization to uncover a non-obvious trend. What tool did you use?",
            "Explain how you would write a SQL query to find the second highest salary in an employee table.",
            "What is the difference between correlation and causation? Provide a clear example."
        ],
        "hard": [
            "Walk me through your process for building a predictive model to forecast customer churn.",
            "How would you approach analyzing a scenario where A/B test results are statistically significant but practically negligible?",
            "Describe an ETL pipeline you built. How did you validate data integrity throughout the transformation?"
        ]
    },
    "frontend developer": {
        "easy": [
            "What is the Virtual DOM in React and why does it exist?",
            "Explain the difference between 'var', 'let', and 'const' in JavaScript.",
            "How do you ensure a web application is responsive across different mobile screen sizes?"
        ],
        "medium": [
            "Describe your approach to handling complex client-side state management in a large-scale React application.",
            "Explain how CSS Grid differs from Flexbox and when you would explicitly choose one over the other.",
            "How do you optimize a slow React application? What specific Web Vitals or metrics do you track?"
        ],
        "hard": [
            "Walk me through the architectural decisions of a complex highly-interactive UI component you built from scratch.",
            "How do you handle race conditions in asynchronous frontend API calls?",
            "Explain your strategy for building accessible (a11y) applications that comply with WCAG standards without compromising design."
        ]
    },
    "backend developer": {
        "easy": [
            "What is the difference between SQL and NoSQL databases?",
            "Explain what middleware is in the context of a backend web framework like Express or FastAPI.",
            "What are HTTP status codes? Name a few common ones and what they represent."
        ],
        "medium": [
            "How do you secure a REST API against common vulnerabilities like SQL Injection and XSS?",
            "Describe a time you had to optimize a slow database query. What steps did you take?",
            "Explain the concept of database indexing and when it can actually hurt performance."
        ],
        "hard": [
            "Describe a critical scenario where you had to decide between implementing microservices versus a monolithic architecture. What was your choice and why?",
            "How do you handle distributed transactions and maintain data consistency across multiple independent services?",
            "Walk me through your strategy for implementing robust, scalable background job processing."
        ]
    },
    "product manager": {
        "easy": [
            "How do you define what makes a 'good' product?",
            "Explain the difference between Agile and Waterfall methodologies.",
            "What do you do when a key stakeholder requests a feature that isn't on the roadmap?"
        ],
        "medium": [
            "Describe a time you had to pivot a product's direction based on user feedback or analytics.",
            "How do you balance prioritizing technical debt versus new feature development?",
            "Tell me about a time you had to align conflicting stakeholder expectations on a product launch."
        ],
        "hard": [
            "Walk me through your framework for pricing and packaging a brand new SaaS product.",
            "Describe a scenario where a product launch completely failed. What metrics did you use to detect the failure, and how did you recover?",
            "How do you influence cross-functional engineering and design teams when you technically have no direct authority over them?"
        ]
    },
    "mobile developer": {
        "easy": ["What is the difference between native and cross-platform development?", "Explain the mobile app lifecycle in either iOS or Android.", "What are the common layouts used in mobile UI design?"],
        "medium": ["How do you handle offline data synchronization in a mobile app?", "Describe your strategy for optimizing app performance and reducing battery drain.", "Explain the difference between state management in Flutter versus React Native."],
        "hard": ["Walk me through the architecture of a complex multi-module mobile application.", "How do you handle deep linking and push notifications at scale?", "Describe a time you had to optimize a slow list rendering with thousands of items."]
    },
    "devops engineer": {
        "easy": ["What is CI/CD and why is it essential for modern software delivery?", "Explain the concept of Infrastructure as Code (IaC).", "What is the difference between a Container and a Virtual Machine?"],
        "medium": ["How would you set up a monitoring and alerting stack for a Kubernetes cluster?", "Describe your approach to managing secrets in a high-security environment.", "Explain the blue-green deployment strategy versus canary releases."],
        "hard": ["Design a global, multi-region failover architecture for a critical web service.", "How do you optimize cloud spend while maintaining high performance and reliability?", "Walk me through how you would automate the recovery of a corrupted production database."]
    },
    "ai/ml engineer": {
        "easy": ["What is the difference between supervised and unsupervised learning?", "Explain what overfitting is and how you can prevent it.", "What are the common metrics used to evaluate a classification model?"],
        "medium": ["How do you handle imbalanced datasets in a machine learning project?", "Explain the concept of Gradient Descent and how it's used in training neural networks.", "What is the difference between L1 and L2 regularization?"],
        "hard": ["Walk me through the architecture of a large-scale recommendation engine.", "How do you deploy and monitor ML models in production (MLOps)?", "Describe the Transformer architecture and why it revolutionized NLP."]
    },
    "security engineer": {
        "easy": ["What is the difference between symmetric and asymmetric encryption?", "Explain the concept of Least Privilege.", "What are some common ways to prevent SQL Injection?"],
        "medium": ["How do you implement OAuth2 and OpenID Connect for secure authentication?", "Describe a time you performed a penetration test. What were your findings?", "What is a zero-trust architecture and how do you implement it?"],
        "hard": ["Design a secure, multi-tenant cloud environment for a financial services platform.", "How do you handle incident response for a large-scale data breach?", "Explain the intricacies of securing a microservices mesh with mTLS."]
    },
    "blockchain developer": {
        "easy": ["What is a smart contract and how does it work?", "Explain the difference between Proof of Work and Proof of Stake.", "What is a decentralized application (dApp)?"],
        "medium": ["How do you optimize gas costs in an Ethereum smart contract?", "Describe the security risks associated with reentrancy attacks.", "What is the difference between Layer 1 and Layer 2 scaling solutions?"],
        "hard": ["Design a cross-chain bridge architecture for transferring assets securely.", "How do you implement a decentralized governance (DAO) system?", "Walk me through the cryptographic principles behind Zero-Knowledge Proofs."]
    },
    "default": {
        "easy": [
            "What would you say is your greatest professional strength?",
            "Can you describe a time when you successfully worked as part of a team?",
            "How do you organize your daily tasks when you have multiple competing priorities?"
        ],
        "medium": [
            "Tell me about a time you had to learn a completely new tool or technology in a very short amount of time.",
            "Describe a situation where you had a fundamental disagreement with a colleague. How did you resolve it?",
            "Give me an example of a time you completely failed to meet a goal. What did you learn?"
        ],
        "hard": [
            "Tell me about a complex project where the requirements were entirely ambiguous. How did you drive it to completion?",
            "Describe a highly stressful scenario where fundamental project infrastructure failed right before a deadline.",
            "How do you navigate a situation where you must deliver critical feedback to a senior leader who fundamentally disagrees with you?"
        ]
    }
}

def get_domain_key(domain: str) -> str:
    domain_lower = domain.lower() if domain else ""
    if 'data' in domain_lower or 'analy' in domain_lower or 'sql' in domain_lower:
        return "data analyst"
    elif 'front' in domain_lower or 'react' in domain_lower or 'ui' in domain_lower:
        return "frontend developer"
    elif 'back' in domain_lower or 'node' in domain_lower or 'python' in domain_lower or 'java' in domain_lower:
        return "backend developer"
    elif 'mobile' in domain_lower or 'ios' in domain_lower or 'android' in domain_lower or 'flutter' in domain_lower:
        return "mobile developer"
    elif 'devops' in domain_lower or 'cloud' in domain_lower or 'infrastructure' in domain_lower:
        return "devops engineer"
    elif 'ml' in domain_lower or 'ai' in domain_lower or 'machine learning' in domain_lower:
        return "ai/ml engineer"
    elif 'security' in domain_lower or 'cyber' in domain_lower or 'pentest' in domain_lower:
        return "security engineer"
    elif 'block' in domain_lower or 'crypto' in domain_lower or 'web3' in domain_lower:
        return "blockchain developer"
    elif 'product' in domain_lower or 'manage' in domain_lower or 'agile' in domain_lower:
        return "product manager"
    elif 'software' in domain_lower or 'developer' in domain_lower or 'engineer' in domain_lower:
        return "software engineer"
    
    return "default"

def get_next_question_semantic(model, domain: str, previous_answer: str = "", history: list = None) -> str:
    domain_key = get_domain_key(domain)
    bank = QUESTION_BANK.get(domain_key, QUESTION_BANK["default"])
    
    # Combine all questions from the current domain into a single list
    all_domain_questions = []
    for difficulty_level in bank.values():
        all_domain_questions.extend(difficulty_level)

    available_questions = [q for q in all_domain_questions if q not in (history or [])]
    
    if not available_questions:
        return "Thank you for the detailed discussion. Can you summarize your key architectural philosophy?"

    # REFINEMENT: If we have a previous answer, find the question that is LEAST similar 
    # to what they just talked about to cover more ground, OR most similar if it's a deep dive.
    # We'll aim for "Topic Coverage" by picking a question that covers a different sub-node.
    if previous_answer and model: # Assuming 'model' is passed or accessible
        try:
            # Encode the previous answer
            ans_embedding = model.encode(previous_answer, convert_to_tensor=True)
            # Encode all available questions
            q_embeddings = model.encode(available_questions, convert_to_tensor=True)
            # Calculate cosine similarity
            from sentence_transformers import util
            cosine_scores = util.cos_sim(ans_embedding, q_embeddings)[0]
            
            # We want to pick a question that is somewhat different (similarity < 0.5) 
            # but still related to the domain to ensure unique coverage.
            # Sorting by similarity and picking the one with the most "novelty" 
            # compared to the last answer.
            score_pairs = []
            for i in range(len(available_questions)):
                score_pairs.append({'score': cosine_scores[i], 'question': available_questions[i]})
            
            # Sort by score ascending (most novel first)
            score_pairs.sort(key=lambda x: x['score'])
            return score_pairs[0]['question']
        except Exception as e:
            print(f"Refinement heuristic failed: {e}")
            return random.choice(available_questions)

    return random.choice(available_questions)

def initialize_session_data(domain: str):
    """
    Initializes a new interview session with a domain-appropriate starting question.
    """
    domain_key = get_domain_key(domain)
    bank = QUESTION_BANK.get(domain_key, QUESTION_BANK["default"])
    
    # Select 5-7 unique questions for the entire session if we were doing batch,
    # but for adaptive we start with one easy domain-specific question.
    start_q = random.choice(bank["easy"])
    
    return {
        "question": start_q,
        "difficulty": "easy",
        "domain_key": domain_key
    }

def evaluate_and_adapt(domain: str, semantic_score: float, current_difficulty: str):
    """
    Evaluates the semantic score and heuristically returns the precise contextual feedback, 
    the adapted difficulty rating, and the dynamically selected next question.
    """
    domain_key = get_domain_key(domain)
    bank = QUESTION_BANK.get(domain_key, QUESTION_BANK["default"])
    
    # 1. Determine Next Difficulty Logic
    next_difficulty = current_difficulty.lower() if current_difficulty else "easy"
    feedback = ""
    
    if semantic_score >= 70:
        if next_difficulty == "easy":
            feedback = "Excellent! Your answer was highly semantic and detailed. Let's try a harder computational concept."
            next_difficulty = "medium"
        elif next_difficulty == "medium":
            feedback = "Outstanding response. You covered the core logic perfectly. Let's move to an advanced architectural scenario."
            next_difficulty = "hard"
        else:
            feedback = "Brilliant! You've mastered this subject matter at the highest level."
            next_difficulty = "hard"
    elif semantic_score >= 40:
        feedback = "Good response, but it could benefit from more specific technical examples. Try to use the STAR method to structure your answer."
        # Keep same difficulty
    else:
        if next_difficulty == "hard":
            feedback = "That's a very challenging topic, and your response lacked depth. Let's step back and approach a more fundamental concept."
            next_difficulty = "medium"
        elif next_difficulty == "medium":
            feedback = "We didn't quite hit the key technical markers there. Let's return to the basics."
            next_difficulty = "easy"
        else:
            feedback = "Your answer was a bit brief. Make sure to fully explain your reasoning with concrete examples."
            next_difficulty = "easy"
            
    # 2. Select Next Question ensuring we don't pick an empty list
    available_qs = bank.get(next_difficulty, bank["easy"])
    next_question = random.choice(available_qs)
    
    return {
        "feedback": feedback,
        "difficulty": next_difficulty,
        "next_question": next_question,
        "category": "technical" if domain_key != "default" else "behavioral"
    }
