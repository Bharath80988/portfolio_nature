from django.core.management.base import BaseCommand
from portfolio.assistant_engine import train_portfolio_slm
from portfolio.models import (
    Certification,
    Education,
    Experience,
    JourneyMilestone,
    KnowledgeChunk,
    Profile,
    Project,
    SkillDomain,
)


class Command(BaseCommand):
    help = 'Seed portfolio data from verified resume, GitHub, and studio designs.'

    def handle(self, *args, **options):
        Profile.objects.all().delete()
        Profile.objects.create(
            name='Bharath D.',
            monogram='BD',
            role='Software Developer',
            location='Chennai, Tamil Nadu',
            short_location='CHENNAI // IN',
            coordinates='13.0827° N, 80.2707° E — CHENNAI, INDIA',
            hero_badge='01 // BACKEND & API ENGINEERING',
            hero_headline='Engineering the systems behind the experience.',
            hero_subheadline=(
                'Backend-focused Software Developer experienced in building reliable REST APIs '
                'with Python, Django, DRF, and real-time communication—backed by 1,300+ coding '
                'challenges solved.'
            ),
            hero_image_url='/images/hero-arch.svg',
            avatar_image_url='/images/avatar.jpg',
            intro_title='Practical systems, clear interfaces.',
            intro_body=(
                'I build dependable backend services, structured REST APIs, and real-time systems '
                'using Python, Django, DRF, Java, and Spring Boot. Completing my B.Tech in '
                "Information Technology at St. Joseph's Institute of Technology (CGPA 8.24) with "
                'industrial training at Ashok Leyland and an API Development Internship at SecureKloud.'
            ),
            about_headline="Behind the systems, there's a person.",
            about_lead=(
                "I'm Bharath D., a backend-focused software developer in Chennai, India, drawn to "
                'the quiet clarity of well-structured APIs, reliable databases, and real-time '
                'backend systems.'
            ),
            about_note=(
                'With 300+ LeetCode and 1,000+ Skillrack problems solved, I enjoy turning complex '
                'engineering requirements into clean data models, tested endpoints, and practical software.'
            ),
            approach_text=(
                'I prefer breaking ambiguous problems into clear data models, well-defined '
                'API contracts, unit-tested endpoints, and clean debugging workflows.'
            ),
            curiosity_text=(
                'I enjoy exploring real-time communication (LiveKit), distributed energy telemetry, '
                'and integrating practical machine learning models into production web backends.'
            ),
            email='bharath622005@gmail.com',
            github_url='https://github.com/Bharath80988',
            linkedin_url='https://www.linkedin.com/in/bharath-d-163784257/',
            resume_url='#resume-placeholder',
        )

        JourneyMilestone.objects.all().delete()
        JourneyMilestone.objects.bulk_create([
            JourneyMilestone(
                period='2020 – 2022 // SCHOOLING',
                title='Lakshmi Garden School — Maths & Computer Science',
                description='Completed SSLC (94.6%) and HSC (77.8%) with a focus on Mathematics and Computer Science.',
                is_highlighted=False,
                order=1,
            ),
            JourneyMilestone(
                period='2022 – 2026 // FOUNDATION',
                title="B.Tech Information Technology — St. Joseph's Institute of Technology",
                description=(
                    'Coursework in DSA, DBMS, Operating Systems, Computer Networks, OOP, and Software '
                    'Engineering (CGPA: 8.24), alongside 1,300+ coding problems solved.'
                ),
                is_highlighted=False,
                order=2,
            ),
            JourneyMilestone(
                period='1 MONTH // INDUSTRIAL TRAINING',
                title='Ashok Leyland — Origin of Predictive Maintenance',
                description=(
                    'Completed a 1-month industrial experience at Ashok Leyland, observing '
                    'automotive component workflows and developing the core idea for the '
                    'Predictive Maintenance System (later published in IEEE).'
                ),
                is_highlighted=False,
                order=3,
            ),
            JourneyMilestone(
                period='MAY 2026 – NOV 2026 // INDUSTRY',
                title='API Development Intern — SecureKloud Technologies',
                description=(
                    'Developed and maintained Django/DRF REST APIs for Ziloy (mental health platform) '
                    'and integrated LiveKit for real-time audio, video, and chat communication.'
                ),
                is_highlighted=True,
                order=4,
            ),
        ])

        Education.objects.all().delete()
        Education.objects.create(
            degree='B.Tech — Information Technology',
            institution="St. Joseph's Institute of Technology, Chennai",
            graduation_year='2026',
            cgpa='8.24',
            summary=(
                'Structured academic training in DSA, DBMS, Operating Systems, Computer Networks, '
                'OOP, and Software Engineering, paired with competitive programming.'
            ),
            stages=[
                {
                    'tag': '2020 – 2022 // SCHOOLING',
                    'title': 'Lakshmi Garden School',
                    'description': 'Maths & Computer Science stream — SSLC: 94.6%, HSC: 77.8%.',
                    'highlighted': False,
                },
                {
                    'tag': '2022 – 2025 // CORE CS',
                    'title': 'DSA, DBMS, OS & Networks',
                    'description': 'Core computer science coursework, 300+ LeetCode and 1,000+ Skillrack problems solved.',
                    'highlighted': False,
                },
                {
                    'tag': '2026 // INDUSTRY',
                    'title': 'Ashok Leyland & SecureKloud',
                    'description': '1-month industrial training at Ashok Leyland and API Development Intern at SecureKloud (May–Nov 2026).',
                    'highlighted': True,
                },
            ],
        )

        Certification.objects.all().delete()
        Certification.objects.bulk_create([
            Certification(
                code='RANK // 01',
                title='TCS CodeVita Season 12 & 13',
                issuer='Tata Consultancy Services',
                year='Global Ranks: 5,315 & 3,449',
                link='https://www.linkedin.com/in/bharath-d-163784257/',
                order=1,
            ),
            Certification(
                code='CERT // 02',
                title='Cisco Networking Fundamentals',
                issuer='Cisco Networking Academy',
                year='2024–2025',
                link='https://www.linkedin.com/in/bharath-d-163784257/',
                order=2,
            ),
            Certification(
                code='DSA // 03',
                title='Problem-Solving: 300+ LeetCode & 1,000+ Skillrack',
                issuer='Competitive & Analytical Practice',
                year='1,300+ Solved',
                link='https://github.com/Bharath80988',
                order=3,
            ),
        ])

        Project.objects.all().delete()
        Project.objects.bulk_create([
            Project(
                slug='predictive-maintenance',
                code='PROJECT // 01',
                category='IEEE PUBLISHED • TELEMETRY',
                title='Predictive Maintenance System',
                short_summary='Real-time automotive sensor monitoring to detect faults early and reduce breakdown risk. Research findings published in IEEE.',
                problem='Reactive vehicle repairs miss early component degradation, leading to unexpected breakdowns and costly downtime.',
                what_i_built='A full-stack sensor monitoring and anomaly analysis system with end-to-end development and testing workflows.',
                key_decisions='Combined Python/Flask and Spring Boot services with a React.js and Node.js layer, publishing design and results in IEEE.',
                approach_architecture=(
                    'Streams automotive component telemetry through an anomaly and failure-behaviour '
                    'analysis pipeline to surface early fault alerts before mechanical failure.'
                ),
                implementation_details=(
                    'Handled the complete development and testing workflow across Python, Flask, '
                    'Spring Boot, Node.js, and React.js, culminating in an IEEE research publication.'
                ),
                challenges_solutions=(
                    'Analysing noisy real-time sensor signals reliably while keeping alert latency low '
                    'enough for proactive maintenance scheduling.'
                ),
                tech_tags=['Python', 'React.js', 'Node.js', 'Spring Boot', 'Flask'],
                image_url='/images/project-predictive.svg',
                github_url='https://github.com/Bharath80988/Predictive-Maintanance',
                demo_url='',
                is_featured=True,
                order=1,
            ),
            Project(
                slug='redefining-recaptcha',
                code='PROJECT // 02',
                category='BEHAVIOURAL SECURITY',
                title='Redefining reCAPTCHA',
                short_summary='Behaviour-based verification system distinguishing bots from humans via mouse, typing, and click-flow patterns.',
                problem='Traditional visual CAPTCHAs add user friction while automated scripts increasingly bypass static checks.',
                what_i_built='A behavioural verification system analysing mouse movements, typing rhythm, and click flow to secure authentication.',
                key_decisions='Evaluated lightweight interaction signals in React + Express.js to reduce false detections without sacrificing UX simplicity.',
                approach_architecture=(
                    'Captures natural client-side interaction telemetry (cursor trajectories, keystroke '
                    'cadence, click flow) and scores sessions in Node.js/Express.js.'
                ),
                implementation_details=(
                    'Built a clean React verification flow paired with an Express.js backend service '
                    'designed to drop into authentication pipelines.'
                ),
                challenges_solutions=(
                    'Lowering false-positive bot flags for legitimate users while keeping the verification '
                    'experience friction-free.'
                ),
                tech_tags=['JavaScript', 'React', 'Node.js', 'Express.js'],
                image_url='/images/project-captcha.svg',
                github_url='https://github.com/Bharath80988/Redefining_Recaptcha',
                demo_url='',
                is_featured=True,
                order=2,
            ),
            Project(
                slug='nexus-energygrid',
                code='PROJECT // 03',
                category='TELEMETRY & FORECASTING',
                title='Nexus EnergyGrid',
                short_summary='Real-time energy telemetry, regional load-balancing, BESS buffering, and 12-hour AI generation forecasting platform.',
                problem='Modern grids face intermittent renewable generation driven by variable weather, requiring real-time supply-demand balancing.',
                what_i_built='An Express.js + React/Vite telemetry platform mapping regional power plants, BESS state-of-charge, and 12-hour forecasts.',
                key_decisions='Integrated Open-Meteo weather APIs with physics-based solar/wind yield models and containerized deployment via Docker.',
                approach_architecture=(
                    'Three-tier architecture: React/Vite + Framer Motion + Recharts client, Express.js '
                    'telemetry & balancing engine, and Open-Meteo / Nominatim external resolvers.'
                ),
                implementation_details=(
                    'Implemented `/api/energy` regional telemetry, `/api/forecast` 12-hour time-series '
                    'projections, and multi-tiered state/city drill-down across India.'
                ),
                challenges_solutions=(
                    'Modeling solar irradiance attenuation, wind kinetic yield, and diurnal demand curves '
                    'accurately in real time.'
                ),
                tech_tags=['React', 'Express.js', 'Node.js', 'Docker'],
                image_url='/images/project-nexus.svg',
                github_url='https://github.com/Bharath80988/Nexus_energygrid',
                demo_url='',
                is_featured=True,
                order=3,
            ),
            Project(
                slug='rag-research-assistant',
                code='PROJECT // 04',
                category='DIGITAL RESEARCH LIBRARY',
                title='RAG Research Assistant (ResearchOS)',
                short_summary='Retrieval-Augmented Generation assistant for indexing, querying, and synthesizing technical documents and research papers.',
                problem='Navigating dense technical papers and multi-document corpora manually slows down engineering and academic research.',
                what_i_built='A Python-powered RAG research library (ResearchOS) that chunks documents, retrieves grounded context, and answers queries.',
                key_decisions='Combined structured document chunking with semantic retrieval so answers stay grounded in source citations.',
                approach_architecture='Document ingestion pipeline paired with vector/keyword retrieval and a grounded Q&A synthesis layer.',
                implementation_details='Built modular Python ingestion and retrieval services under ResearchOS.',
                challenges_solutions='Keeping retrieval fast and minimizing hallucinated citations across multi-page PDFs.',
                tech_tags=['Python', 'RAG', 'NLP', 'Vector Search'],
                image_url='/images/hero-arch.svg',
                github_url='https://github.com/Bharath80988/ResearchOS',
                demo_url='',
                is_featured=True,
                order=4,
            ),
        ])

        Experience.objects.all().delete()
        Experience.objects.bulk_create([
            Experience(
                period='MAY 2026 – NOV 2026 • CHENNAI, TN',
                role='API Development Intern',
                company='SecureKloud Technologies',
                team='Ziloy — Mental Health Platform',
                badge='BACKEND & REAL-TIME',
                responsibilities=(
                    'Developed and maintained REST APIs for Ziloy, a mental health platform, using '
                    'Python, Django, and Django REST Framework (DRF); debugged backend issues and resolved bugs.'
                ),
                key_learning=(
                    'Integrated LiveKit as an alternative to Twilio for real-time audio/video '
                    'communication, and independently built real-time chat functionality using LiveKit.'
                ),
                highlights=(
                    'Delivered production Django/DRF APIs, wrote unit tests, and shipped LiveKit-powered '
                    'real-time audio, video, and chat features for application users.'
                ),
                tech_tags=['Python', 'Django', 'Django REST Framework', 'SQL', 'LiveKit', 'Git', 'Postman'],
                is_placeholder=False,
                order=1,
            ),
            Experience(
                period='1 MONTH • CHENNAI, TN',
                role='Industrial Trainee / Intern',
                company='Ashok Leyland',
                team='Automotive Systems & Maintenance',
                badge='AUTOMOTIVE & ML IDEA',
                responsibilities=(
                    'Completed a 1-month industrial experience at Ashok Leyland, studying automotive '
                    'component monitoring and maintenance workflows.'
                ),
                key_learning=(
                    'Identified how reactive repairs cause avoidable vehicle downtime—forming the '
                    'foundational idea for the IEEE-published Predictive Maintenance System.'
                ),
                highlights=(
                    'Translated shop-floor component failure observations into a real-time sensor '
                    'monitoring and anomaly detection software architecture.'
                ),
                tech_tags=['Automotive Telemetry', 'Fault Analysis', 'Predictive Maintenance'],
                is_placeholder=False,
                order=2,
            ),
        ])

        SkillDomain.objects.all().delete()
        SkillDomain.objects.bulk_create([
            SkillDomain(
                code='DOMAIN // 01',
                title='Backend Development',
                icon='dns',
                description='Structuring server-side business logic, REST APIs, unit tests, and maintainable services.',
                skills=['Python', 'Java', 'Django', 'Django REST Framework', 'Spring Boot', 'Express.js'],
                is_featured_strip=False,
                order=1,
            ),
            SkillDomain(
                code='DOMAIN // 02',
                title='API & Real-Time Systems',
                icon='api',
                description='Designing clean API contracts, real-time audio/video/chat integrations, and reliable debugging.',
                skills=['REST APIs', 'LiveKit (Audio/Video/Chat)', 'Authentication', 'Unit Testing', 'Request Validation'],
                is_featured_strip=False,
                order=2,
            ),
            SkillDomain(
                code='DOMAIN // 03',
                title='Databases',
                icon='database',
                description='Modelling relational and document schemas with attention to SQL queries and data integrity.',
                skills=['MySQL', 'MongoDB', 'SQL', 'Data Modelling'],
                is_featured_strip=False,
                order=3,
            ),
            SkillDomain(
                code='DOMAIN // 04',
                title='Frontend & Integration',
                icon='web',
                description='Connecting backend APIs to responsive React interfaces styled with Tailwind CSS.',
                skills=['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js'],
                is_featured_strip=False,
                order=4,
            ),
            SkillDomain(
                code='DOMAIN // 05',
                title='DevOps & Cloud Tools',
                icon='cloud',
                description='Containerising services, automating CI/CD workflows, and testing endpoints.',
                skills=['AWS', 'Docker', 'GitHub Actions', 'GitHub', 'Git', 'Postman'],
                is_featured_strip=True,
                order=5,
            ),
        ])

        KnowledgeChunk.objects.all().delete()
        KnowledgeChunk.objects.bulk_create([
            KnowledgeChunk(
                topic='Contact & Links',
                keywords=['contact', 'email', 'phone', 'linkedin', 'github', 'reach', 'hire'],
                answer=(
                    'You can reach Bharath at bharath622005@gmail.com or +91 80988 97295 (Chennai, TN), '
                    'or connect via GitHub (github.com/Bharath80988) and LinkedIn.'
                ),
                state='SUCCESS',
                order=1,
            ),
            KnowledgeChunk(
                topic='Coding Achievements & CodeVita',
                keywords=['codevita', 'tcs', 'leetcode', 'skillrack', 'cisco', 'rank', 'achievement', 'cert'],
                answer=(
                    'Bharath solved 300+ LeetCode and 1,000+ Skillrack problems (1,300+ total), '
                    'secured Global Ranks 5,315 & 3,449 in TCS CodeVita Seasons 12 & 13, and holds '
                    'Cisco Networking Fundamentals (2024–2025).'
                ),
                state='EXPLAINING',
                order=2,
            ),
            KnowledgeChunk(
                topic='SecureKloud & Ziloy Internship',
                keywords=['securekloud', 'ziloy', 'livekit', 'twilio', 'intern', 'internship', 'chat'],
                answer=(
                    'As an API Development Intern at SecureKloud Technologies (May–Nov 2026), Bharath '
                    'built Django/DRF REST APIs for Ziloy (mental health platform), integrated LiveKit '
                    'for real-time audio/video (replacing Twilio), and independently built LiveKit chat.'
                ),
                state='EXPLAINING',
                order=3,
            ),
            KnowledgeChunk(
                topic='Ashok Leyland & Predictive Maintenance Origin',
                keywords=['ashok', 'leyland', 'ashokleyland', 'predictive', 'idea', 'origin', '1 month'],
                answer=(
                    'Bharath completed a 1-month experience at Ashok Leyland, where observing '
                    'automotive maintenance workflows inspired his IEEE-published Predictive Maintenance System.'
                ),
                state='EXPLAINING',
                order=4,
            ),
            KnowledgeChunk(
                topic='IEEE Publication',
                keywords=['ieee', 'paper', 'research', 'publish', 'predictive', 'maintenance'],
                answer=(
                    'Bharath published research findings in IEEE based on his Predictive Maintenance '
                    'System, which monitors real-time automotive sensor data to detect faults early.'
                ),
                state='EXPLAINING',
                order=5,
            ),
        ])

        slm_stats = train_portfolio_slm()
        self.stdout.write(
            self.style.SUCCESS(
                f"Portfolio database seeded and SLM trained ({slm_stats['num_documents']} docs, {slm_stats['vocab_size']} tokens)."
            )
        )
