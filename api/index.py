import os
from flask import Flask, render_template, jsonify, request, send_from_directory

# Initialize Flask app configured for Vercel serverless environment
app = Flask(
    __name__,
    template_folder=os.path.join(os.path.dirname(os.path.abspath(__file__)), '../templates'),
    static_folder=os.path.join(os.path.dirname(os.path.abspath(__file__)), '../static')
)

# Pranav's Portfolio Projects Data (Brand Earth Palette Accents)
PROJECTS_DATA = [
    {
        "id": 1,
        "title": "Personal Landing Page",
        "category": "web",
        "category_label": "3D Web & Flask",
        "description": "Sophisticated, modern interactive portfolio engineered with Flask, organic canvas illustration, and Vercel serverless integration featuring clean responsive design.",
        "tags": ["Python", "Flask", "Canvas API", "HTML5/CSS3"],
        "metrics": "Serverless Vercel Architecture",
        "github": "https://github.com/Pranavvvvv13",
        "demo": "#",
        "featured": True,
        "image_accent": "linear-gradient(135deg, #D85A30 0%, #D4A574 100%)"
    },
    {
        "id": 2,
        "title": "n8n Automation Workflow",
        "category": "tools",
        "category_label": "Automation & Integration",
        "description": "Automated multi-service API pipeline built using n8n and Python scripts to streamline data synchronization, webhooks, and task automation.",
        "tags": ["n8n", "Python", "REST APIs", "Webhooks", "JSON"],
        "metrics": "Automated Pipeline Execution",
        "github": "https://github.com/Pranavvvvv13",
        "demo": "#",
        "featured": True,
        "image_accent": "linear-gradient(135deg, #707B69 0%, #B8927D 100%)"
    },
    {
        "id": 3,
        "title": "SAR Crop Health Monitor",
        "category": "aiml",
        "category_label": "AI & GeoSpatial ML",
        "description": "Machine learning analytics platform analyzing Synthetic Aperture Radar (SAR) imagery for vegetation health index and crop monitoring.",
        "tags": ["Python", "PyTorch", "OpenCV", "NumPy", "Scikit-Learn"],
        "metrics": "Deep Learning Precision",
        "github": "https://github.com/Pranavvvvv13",
        "demo": "#",
        "featured": True,
        "image_accent": "linear-gradient(135deg, #B8927D 0%, #E8D5C4 100%)"
    },
    {
        "id": 4,
        "title": "AI Image Classification Lab",
        "category": "aiml",
        "category_label": "Computer Vision",
        "description": "Convolutional Neural Network (CNN) pipeline trained for object categorization and feature extraction with evaluation metrics visualization.",
        "tags": ["Python", "TensorFlow", "OpenCV", "Matplotlib"],
        "metrics": "High Accuracy Classification",
        "github": "https://github.com/Pranavvvvv13",
        "demo": "#",
        "featured": False,
        "image_accent": "linear-gradient(135deg, #D4A574 0%, #D85A30 100%)"
    }
]

# Pranav's Categorized Technical Skills
SKILLS_DATA = [
    {
        "category": "Programming",
        "icon": "code-2",
        "skills": [
            {"name": "Python", "level": 92},
            {"name": "Java", "level": 82},
            {"name": "C++", "level": 78},
            {"name": "C", "level": 80}
        ]
    },
    {
        "category": "Web Development",
        "icon": "layout-grid",
        "skills": [
            {"name": "HTML5 & Semantic Markup", "level": 95},
            {"name": "CSS3 & Modern Layouts", "level": 90},
            {"name": "JavaScript (ES6+)", "level": 85},
            {"name": "Flask Framework", "level": 88}
        ]
    },
    {
        "category": "AI / Machine Learning",
        "icon": "brain",
        "skills": [
            {"name": "Artificial Intelligence Fundamentals", "level": 88},
            {"name": "Natural Language Processing (NLP)", "level": 82},
            {"name": "Computer Vision & OpenCV", "level": 80},
            {"name": "Data Analysis & NumPy/Pandas", "level": 88}
        ]
    },
    {
        "category": "Tools & Environment",
        "icon": "wrench",
        "skills": [
            {"name": "GitHub & Git Version Control", "level": 90},
            {"name": "VS Code & Development Environment", "level": 95},
            {"name": "Docker Containerization", "level": 78},
            {"name": "n8n Workflow Automation", "level": 85}
        ]
    },
    {
        "category": "Other",
        "icon": "pen-tool",
        "skills": [
            {"name": "UI/UX Design Principles", "level": 82},
            {"name": "Algorithm Design & Logic", "level": 88},
            {"name": "Problem Solving", "level": 92}
        ]
    }
]

# Currently Learning Focus Cards
CURRENTLY_LEARNING_DATA = [
    {
        "topic": "Java Programming",
        "icon": "coffee",
        "badge": "Core Language",
        "description": "Deepening Object-Oriented Programming (OOP) concepts, data structures, and multi-threading architecture in Java.",
        "progress_label": "Active Focus"
    },
    {
        "topic": "C++ & Systems",
        "icon": "terminal",
        "badge": "Performance",
        "description": "Mastering memory management, pointers, STL algorithms, and high-performance competitive problem solving.",
        "progress_label": "Active Focus"
    },
    {
        "topic": "UI/UX Design Fundamentals",
        "icon": "figma",
        "badge": "Design System",
        "description": "Exploring modern editorial grid layouts, visual hierarchy, typography pairings, and human-centered design principles.",
        "progress_label": "Creative Exploration"
    }
]

@app.route('/')
def home():
    """Render Pranav's main portfolio template."""
    return render_template('index.html')

@app.route('/api/projects', methods=['GET'])
def get_projects():
    """Return JSON list of Pranav's portfolio projects."""
    category = request.args.get('category', 'all')
    if category != 'all':
        filtered = [p for p in PROJECTS_DATA if p['category'] == category]
        return jsonify({"success": True, "data": filtered})
    return jsonify({"success": True, "data": PROJECTS_DATA})

@app.route('/api/skills', methods=['GET'])
def get_skills():
    """Return JSON list of Pranav's technical skills."""
    return jsonify({"success": True, "data": SKILLS_DATA})

@app.route('/api/learning', methods=['GET'])
def get_learning():
    """Return JSON list of topics currently being learned."""
    return jsonify({"success": True, "data": CURRENTLY_LEARNING_DATA})

@app.route('/api/contact', methods=['POST'])
def contact():
    """Handle contact form submission."""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "message": "Invalid submission data."}), 400

        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        message = data.get('message', '').strip()

        if not name or not email or not message:
            return jsonify({"success": False, "message": "Please fill in all required fields."}), 400

        return jsonify({
            "success": True,
            "message": f"Thank you, {name}! Your message has been sent to Pranav. I will reply to {email} soon."
        })
    except Exception as e:
        return jsonify({"success": False, "message": f"Server error: {str(e)}"}), 500

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
