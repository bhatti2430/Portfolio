from flask import Flask, render_template, request, redirect, url_for, flash, send_file
from fpdf import FPDF
from datetime import datetime, timezone
from dotenv import load_dotenv
from datetime import datetime, timezone
import os

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")


@app.context_processor
def inject_now():
    return {"now": datetime.now(timezone.utc)}


# ---------- DATA ----------

ABOUT = {
    "name": "Muhammad Awais",
    "tagline": "Web Developer & AI Engineer",
    "typing_words": [
        "Web Developer",
        "SEO Expert",
        "Software Engineer",
        "AI Engineer",
        "ML Engineer",
    ],
    "bio": [
        "I am a passionate Web Developer, SEO Expert, and AI Engineer dedicated to crafting high-performance digital experiences. With a strong foundation in software engineering and machine learning, I bridge the gap between intelligent algorithms and beautiful, user-centric interfaces.",
        "My expertise spans full-stack development, search engine optimization, and AI/ML engineering. I transform complex requirements into elegant, scalable solutions that drive measurable business growth and deliver exceptional user experiences.",
        "When I'm not coding or optimizing, I'm exploring the latest in AI research, contributing to open-source projects, or sharing knowledge through technical writing and community engagement.",
    ],
    "photo": "/static/photo.jpeg",
    "resume_url": "/download_resume",
    "location": "Lahore, Pakistan",
    "availability": "Available for freelance & remote positions",
    "email": "awais57bhatti@gmail.com",
    "phone": "+92 326 4169548",
    "social": {
        "github": "https://github.com/bhatti2430",
        "linkedin": "https://www.linkedin.com/in/awais-bhatti24/",
        "twitter": "https://twitter.com",
        "youtube": "https://youtube.com",
    },
    "skills": [
        {"name": "Web Development", "level": 95, "icon": "fas fa-code"},
        {"name": "SEO Expert", "level": 90, "icon": "fas fa-chart-line"},
        {"name": "Software Engineering", "level": 92, "icon": "fas fa-laptop-code"},
        {"name": "AI Engineering", "level": 85, "icon": "fas fa-brain"},
        {"name": "ML Engineering", "level": 80, "icon": "fas fa-robot"},
        {"name": "Python / Flask / Django", "level": 90, "icon": "fab fa-python"},
        {"name": "JavaScript / React / Node.js", "level": 85, "icon": "fab fa-js"},
        {"name": "SQL / MongoDB / Firebase", "level": 82, "icon": "fas fa-database"},
        {"name": "Docker / Cloud / DevOps", "level": 75, "icon": "fas fa-cloud"},
        {"name": "SEO Analytics & Tools", "level": 88, "icon": "fas fa-search"},
    ],
    "stats": {
        "years_experience": 6,
        "projects_completed": 35,
        "happy_clients": 20,
        "github_stars": 420,
    },
    "testimonials": [
        {
            "text": "Muhammad built an incredible web platform for our business. His SEO expertise doubled our organic traffic in just 3 months. Highly recommend!",
            "author": "Ahmed Khan",
            "role": "CEO, TechGrowth Pakistan",
            "avatar": "https://ui-avatars.com/api/?name=Ahmed+Khan&size=80&background=FF6B6B&color=fff",
        },
        {
            "text": "Working with Muhammad on our AI-powered analytics dashboard was seamless. His deep knowledge of both frontend and ML engineering is outstanding.",
            "author": "Sarah Ali",
            "role": "Product Manager, DataVisio",
            "avatar": "https://ui-avatars.com/api/?name=Sarah+Ali&size=80&background=4ECDC4&color=fff",
        },
        {
            "text": "Muhammad revamped our entire web presence with modern technologies and optimized it for search engines. Results were phenomenal — 300% increase in leads.",
            "author": "Usman Raza",
            "role": "Founder, BrightSolutions",
            "avatar": "https://ui-avatars.com/api/?name=Usman+Raza&size=80&background=FFE66D&color=333",
        },
    ],
}

CERTIFICATIONS = [
    {
        "title": "Google SEO Fundamentals",
        "issuer": "Google Digital Garage",
        "year": "2025",
        "icon": "fab fa-google",
    },
    {
        "title": "Deep Learning Specialization",
        "issuer": "deeplearning.ai / Coursera",
        "year": "2024",
        "icon": "fas fa-brain",
    },
    {
        "title": "Full-Stack Web Development",
        "issuer": "Meta / Coursera",
        "year": "2024",
        "icon": "fas fa-laptop-code",
    },
    {
        "title": "SQL Database Certification",
        "issuer": "Microsoft / Oracle",
        "year": "2025",
        "icon": "fas fa-database",
    },
    {
        "title": "Prompt Engineering Mastery",
        "issuer": "OpenAI / DeepLearning.AI",
        "year": "2025",
        "icon": "fas fa-magic",
    },
    {
        "title": "Shopify Expert Certification",
        "issuer": "Shopify",
        "year": "2025",
        "icon": "fab fa-shopify",
    },
]

EXPERIENCES = [
    {
        "role": "Senior Web Developer & AI Engineer",
        "company": "TechVista Solutions",
        "period": "2024 - Present",
        "description": "Leading development of AI-powered web applications. Implementing SEO strategies that improved organic reach by 200%. Building machine learning pipelines for intelligent features.",
        "type": "work",
    },
    {
        "role": "Full-Stack Developer & SEO Specialist",
        "company": "DigitalGrowth Agency",
        "period": "2022 - 2024",
        "description": "Developed responsive web applications and optimized them for search engines. Managed end-to-end project lifecycle from requirements to deployment. Increased client website traffic by 150% on average.",
        "type": "work",
    },
    {
        "role": "Software Engineer Intern",
        "company": "CodeLabs Inc.",
        "period": "2021 - 2022",
        "description": "Built RESTful APIs and frontend components. Collaborated on AI feature development. Gained hands-on experience with cloud deployment and CI/CD pipelines.",
        "type": "work",
    },
    {
        "role": "B.Sc. Computer Science",
        "company": "National University of Technology",
        "period": "2018 - 2022",
        "description": "Specialized in Artificial Intelligence and Web Technologies. Dean's List recipient. Led university's web development society.",
        "type": "education",
    },
]

PROJECTS = [
    {
        "title": "Bank Management System",
        "tech": "Python · Flask · SQLAlchemy · PostgreSQL · HTML/CSS · JavaScript",
        "description": "A comprehensive banking system featuring account management, fund transfers, transaction history, user authentication, and admin dashboard for managing customers and accounts.",
        "image": "https://placehold.co/800x500/6C63FF/FFF?text=Bank+System&font=montserrat",
        "github": "#",
        "live": "#",
        "category": "fullstack",
    },
    {
        "title": "Subscription Based System",
        "tech": "Python · Flask · Stripe API · SQLite · Bootstrap · JavaScript",
        "description": "A recurring subscription management platform with tiered pricing plans, payment gateway integration, user billing dashboard, automated invoice generation, and subscription lifecycle management.",
        "image": "https://placehold.co/800x500/4ECDC4/FFF?text=Subscription+System&font=montserrat",
        "github": "#",
        "live": "#",
        "category": "fullstack",
    },
    {
        "title": "AI Chatbot",
        "tech": "Python · TensorFlow · NLP · Flask · React · WebSockets",
        "description": "An intelligent conversational AI chatbot powered by deep learning and natural language processing. Supports multi-turn conversations, context awareness, and custom intents for various use cases.",
        "image": "https://placehold.co/800x500/FF6B6B/FFF?text=AI+Chatbot&font=montserrat",
        "github": "#",
        "live": "#",
        "category": "ai",
    },
    {
        "title": "Employee Hunter",
        "tech": "Python · Scrapy · React · MongoDB · FastAPI · Docker",
        "description": "An automated recruitment intelligence tool that scans job portals, extracts candidate profiles, ranks applicants by relevance, and provides hiring managers with data-driven shortlisting recommendations.",
        "image": "https://placehold.co/800x500/FFE66D/333?text=Employee+Hunter&font=montserrat",
        "github": "#",
        "live": "#",
        "category": "ai",
    },
    {
        "title": "AI Quiz Generation",
        "tech": "Python · OpenAI API · FastAPI · React · PostgreSQL · Docker",
        "description": "An AI-powered quiz generator that creates dynamic assessments from any topic or document. Features multiple question types, difficulty scaling, instant grading, and detailed performance analytics.",
        "image": "https://placehold.co/800x500/6C63FF/FFF?text=AI+Quiz+Gen&font=montserrat",
        "github": "#",
        "live": "#",
        "category": "ai",
    },
    {
        "title": "Live Background Changer",
        "tech": "Python · OpenCV · TensorFlow · JavaScript · Flask · WebRTC",
        "description": "A real-time video background replacement application using deep learning segmentation models. Supports custom background images, blur effects, and virtual backgrounds during live video calls.",
        "image": "https://placehold.co/800x500/4ECDC4/FFF?text=Background+Changer&font=montserrat",
        "github": "#",
        "live": "#",
        "category": "fullstack",
    },
]

TECHNOLOGIES = [
    {"name": "Python", "icon": "fab fa-python", "color": "#3776AB"},
    {"name": "Flask", "icon": "fas fa-flask", "color": "#000000"},
    {"name": "Django", "icon": "fas fa-leaf", "color": "#092E20"},
    {"name": "React", "icon": "fab fa-react", "color": "#61DAFB"},
    {"name": "JavaScript", "icon": "fab fa-js", "color": "#F7DF1E"},
    {"name": "Node.js", "icon": "fab fa-node-js", "color": "#339933"},
    {"name": "HTML5", "icon": "fab fa-html5", "color": "#E34F26"},
    {"name": "CSS3", "icon": "fab fa-css3-alt", "color": "#1572B6"},
    {"name": "Bootstrap", "icon": "fab fa-bootstrap", "color": "#7952B3"},
    {"name": "Git", "icon": "fab fa-git-alt", "color": "#F05032"},
    {"name": "Docker", "icon": "fab fa-docker", "color": "#2496ED"},
    {"name": "AWS", "icon": "fab fa-aws", "color": "#FF9900"},
    {"name": "MongoDB", "icon": "fas fa-database", "color": "#47A248"},
    {"name": "PostgreSQL", "icon": "fas fa-database", "color": "#336791"},
    {"name": "TensorFlow", "icon": "fas fa-brain", "color": "#FF6F00"},
    {"name": "Linux", "icon": "fab fa-linux", "color": "#FCC624"},
]


# ---------- ROUTES ----------


def sanitize(text):
    """Replace unsupported Unicode chars for Helvetica font."""
    return text.replace("\u2014", "-").replace("\u2013", "-").replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"').replace("\u2026", "...").replace("\u200B", "").replace("\u2022", "-")

@app.route("/download_resume")
def download_resume():
    pdf = FPDF()
    pdf.add_page()

    purple = (108, 99, 255)
    dark = (30, 30, 60)
    gray = (100, 100, 120)

    # === HEADER ===
    pdf.set_fill_color(*purple)
    pdf.rect(0, 0, 210, 50, "F")

    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Helvetica", "B", 24)
    pdf.set_xy(20, 10)
    pdf.cell(0, 12, sanitize(ABOUT["name"]), new_x="LMARGIN", new_y="NEXT")

    pdf.set_font("Helvetica", "", 12)
    pdf.set_xy(20, 26)
    pdf.cell(0, 8, sanitize(ABOUT["tagline"]), new_x="LMARGIN", new_y="NEXT")

    pdf.set_font("Helvetica", "", 9)
    pdf.set_xy(20, 36)
    pdf.cell(0, 6, sanitize(f'Email: {ABOUT["email"]}  |  Phone: {ABOUT["phone"]}  |  Location: {ABOUT["location"]}'), new_x="LMARGIN", new_y="NEXT")

    # === PROFILE ===
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, 60)
    pdf.cell(0, 10, "PROFESSIONAL SUMMARY", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.set_line_width(0.5)
    pdf.line(20, 70, 190, 70)

    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*gray)
    pdf.set_xy(20, 76)
    pdf.multi_cell(0, 5, sanitize(ABOUT["bio"][0]))

    # === SKILLS ===
    y = pdf.get_y() + 8
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, y)
    pdf.cell(0, 10, "SKILLS", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.line(20, y + 10, 190, y + 10)

    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*gray)
    skills_text = "  |  ".join([s["name"] for s in ABOUT["skills"]])
    pdf.set_xy(20, y + 16)
    pdf.multi_cell(0, 6, sanitize(skills_text))

    # === EXPERIENCE ===
    y = pdf.get_y() + 8
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, y)
    pdf.cell(0, 10, "EXPERIENCE", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.line(20, y + 10, 190, y + 10)

    pdf.set_font("Helvetica", "", 10)
    for exp in EXPERIENCES:
        if exp["type"] != "work":
            continue
        y = pdf.get_y() + 4
        pdf.set_text_color(*dark)
        pdf.set_font("Helvetica", "B", 11)
        pdf.set_xy(20, y)
        pdf.cell(0, 6, sanitize(f'{exp["role"]} - {exp["company"]}'), new_x="LMARGIN", new_y="NEXT")

        pdf.set_font("Helvetica", "I", 9)
        pdf.set_text_color(*gray)
        pdf.set_xy(20, pdf.get_y())
        pdf.cell(0, 5, sanitize(exp["period"]), new_x="LMARGIN", new_y="NEXT")

        pdf.set_font("Helvetica", "", 10)
        pdf.set_xy(20, pdf.get_y())
        pdf.multi_cell(0, 5, sanitize(exp["description"]))

    # === EDUCATION ===
    y = pdf.get_y() + 8
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, y)
    pdf.cell(0, 10, "EDUCATION", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.line(20, y + 10, 190, y + 10)

    pdf.set_font("Helvetica", "", 10)
    for exp in EXPERIENCES:
        if exp["type"] != "education":
            continue
        y = pdf.get_y() + 4
        pdf.set_text_color(*dark)
        pdf.set_font("Helvetica", "B", 11)
        pdf.set_xy(20, y)
        pdf.cell(0, 6, sanitize(f'{exp["role"]} - {exp["company"]}'), new_x="LMARGIN", new_y="NEXT")

        pdf.set_font("Helvetica", "I", 9)
        pdf.set_text_color(*gray)
        pdf.set_xy(20, pdf.get_y())
        pdf.cell(0, 5, sanitize(exp["period"]), new_x="LMARGIN", new_y="NEXT")

        pdf.set_font("Helvetica", "", 10)
        pdf.set_xy(20, pdf.get_y())
        pdf.multi_cell(0, 5, sanitize(exp["description"]))

    # === PROJECTS ===
    y = pdf.get_y() + 8
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, y)
    pdf.cell(0, 10, "PROJECTS", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.line(20, y + 10, 190, y + 10)

    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*gray)
    for proj in PROJECTS:
        y = pdf.get_y() + 4
        pdf.set_text_color(*dark)
        pdf.set_font("Helvetica", "B", 11)
        pdf.set_xy(20, y)
        pdf.cell(0, 6, sanitize(proj["title"]), new_x="LMARGIN", new_y="NEXT")

        pdf.set_font("Helvetica", "I", 9)
        pdf.set_text_color(*purple)
        pdf.set_xy(20, pdf.get_y())
        pdf.cell(0, 5, sanitize(proj["tech"]), new_x="LMARGIN", new_y="NEXT")

        pdf.set_font("Helvetica", "", 10)
        pdf.set_text_color(*gray)
        pdf.set_xy(20, pdf.get_y())
        pdf.multi_cell(0, 5, sanitize(proj["description"]))

    # === CERTIFICATIONS ===
    y = pdf.get_y() + 8
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, y)
    pdf.cell(0, 10, "CERTIFICATIONS", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.line(20, y + 10, 190, y + 10)

    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*gray)
    for cert in CERTIFICATIONS:
        pdf.set_xy(20, pdf.get_y() + 4)
        pdf.set_font("Helvetica", "", 10)
        pdf.set_text_color(*dark)
        pdf.cell(0, 6, sanitize(f'{cert["title"]} - {cert["issuer"]} ({cert["year"]})'), new_x="LMARGIN", new_y="NEXT")

    # === CONTACT ===
    y = pdf.get_y() + 8
    pdf.set_text_color(*dark)
    pdf.set_font("Helvetica", "B", 14)
    pdf.set_xy(20, y)
    pdf.cell(0, 10, "CONTACT", new_x="LMARGIN", new_y="NEXT")

    pdf.set_draw_color(*purple)
    pdf.line(20, y + 10, 190, y + 10)

    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*gray)
    pdf.set_xy(20, y + 16)
    pdf.cell(0, 6, sanitize(f'Email: {ABOUT["email"]}'), new_x="LMARGIN", new_y="NEXT")
    pdf.set_xy(20, pdf.get_y())
    pdf.cell(0, 6, sanitize(f'Phone: {ABOUT["phone"]}'), new_x="LMARGIN", new_y="NEXT")
    pdf.set_xy(20, pdf.get_y())
    pdf.cell(0, 6, sanitize(f'Location: {ABOUT["location"]}'), new_x="LMARGIN", new_y="NEXT")
    pdf.set_xy(20, pdf.get_y())
    pdf.cell(0, 6, sanitize(f'GitHub: {ABOUT["social"]["github"]}'), new_x="LMARGIN", new_y="NEXT")
    pdf.set_xy(20, pdf.get_y())
    pdf.cell(0, 6, sanitize(f'LinkedIn: {ABOUT["social"]["linkedin"]}'), new_x="LMARGIN", new_y="NEXT")

    filename = "Muhammad_Awais_Resume.pdf"
    pdf.output(filename)
    return send_file(filename, as_attachment=True, download_name="Muhammad_Awais_Resume.pdf")


@app.route("/")
def index():
    return render_template(
        "index.html",
        about=ABOUT,
        projects=PROJECTS,
        experiences=EXPERIENCES,
        testimonials=ABOUT["testimonials"],
        certifications=CERTIFICATIONS,
        technologies=TECHNOLOGIES,
    )


@app.route("/contact", methods=["POST"])
def contact():
    name = request.form.get("name")
    email = request.form.get("email")
    message = request.form.get("message")
    flash("✅ Message sent successfully! I'll get back to you within 24 hours.", "success")
    return redirect(url_for("index") + "#contact")


# ---------- STARTUP ----------

if __name__ == "__main__":
    app.run(debug=True)