from django.db import models


class Profile(models.Model):
    """Singleton-style profile holding hero, about, and contact metadata."""

    name = models.CharField(max_length=120, default='Bharath D.')
    monogram = models.CharField(max_length=8, default='BD')
    role = models.CharField(max_length=120, default='Software Developer')
    location = models.CharField(max_length=120, default='Chennai, India')
    short_location = models.CharField(max_length=60, default='CHENNAI // IN')
    coordinates = models.CharField(max_length=120, default='13.0827° N, 80.2707° E — CHENNAI, INDIA')

    hero_badge = models.CharField(max_length=120, default='01 // BACKEND & API ENGINEERING')
    hero_headline = models.CharField(max_length=200, default='Engineering the systems behind the experience.')
    hero_subheadline = models.TextField()
    hero_image_url = models.CharField(max_length=500, default='/images/hero-arch.png')
    avatar_image_url = models.CharField(max_length=500, default='/images/avatar-guide.png')

    intro_title = models.CharField(max_length=160, default='Practical systems, clear interfaces.')
    intro_body = models.TextField()

    about_headline = models.CharField(max_length=200, default="Behind the systems, there's a person.")
    about_lead = models.TextField()
    about_note = models.TextField(blank=True)
    approach_text = models.TextField()
    curiosity_text = models.TextField()

    email = models.EmailField(default='bharath.placeholder@example.com')
    github_url = models.CharField(max_length=300, default='#github-placeholder')
    linkedin_url = models.CharField(max_length=300, default='#linkedin-placeholder')
    resume_url = models.CharField(max_length=300, default='#resume-placeholder')

    class Meta:
        verbose_name = 'Profile'
        verbose_name_plural = 'Profile'

    def __str__(self):
        return f'{self.name} — {self.role}'


class JourneyMilestone(models.Model):
    """Developer journey timeline entries shown on the About page."""

    period = models.CharField(max_length=80)
    title = models.CharField(max_length=160)
    description = models.TextField()
    is_highlighted = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f'{self.period}: {self.title}'


class Education(models.Model):
    """Primary undergraduate degree and progression stages."""

    degree = models.CharField(max_length=160)
    institution = models.CharField(max_length=200)
    graduation_year = models.CharField(max_length=20)
    cgpa = models.CharField(max_length=20)
    summary = models.TextField()
    stages = models.JSONField(default=list)

    class Meta:
        verbose_name_plural = 'Education'

    def __str__(self):
        return f'{self.degree} ({self.graduation_year})'


class Certification(models.Model):
    """Verified coursework and certifications."""

    code = models.CharField(max_length=30)
    title = models.CharField(max_length=180)
    issuer = models.CharField(max_length=120, default='NPTEL')
    year = models.CharField(max_length=40, default='[Year Placeholder]')
    link = models.CharField(max_length=300, default='#')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.title


class Project(models.Model):
    """Engineering project and structured case study."""

    slug = models.SlugField(unique=True)
    code = models.CharField(max_length=30)
    category = models.CharField(max_length=80)
    title = models.CharField(max_length=160)
    short_summary = models.TextField()
    problem = models.TextField()
    what_i_built = models.TextField()
    key_decisions = models.TextField()

    approach_architecture = models.TextField(blank=True)
    implementation_details = models.TextField(blank=True)
    challenges_solutions = models.TextField(blank=True)

    tech_tags = models.JSONField(default=list)
    image_url = models.CharField(max_length=500, default='/images/project-predictive.png')
    github_url = models.CharField(max_length=300, default='#github-placeholder')
    demo_url = models.CharField(max_length=300, blank=True)
    is_featured = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f'{self.code} — {self.title}'


class Experience(models.Model):
    """Industry internship and work experience timeline items."""

    period = models.CharField(max_length=80)
    role = models.CharField(max_length=160)
    company = models.CharField(max_length=120)
    team = models.CharField(max_length=120, blank=True)
    badge = models.CharField(max_length=60, default='BACKEND & API')
    responsibilities = models.TextField()
    key_learning = models.TextField(blank=True)
    highlights = models.TextField(blank=True)
    tech_tags = models.JSONField(default=list)
    is_placeholder = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f'{self.role} — {self.company}'


class SkillDomain(models.Model):
    """Capability domains displayed on the Expertise page and Home preview."""

    code = models.CharField(max_length=30)
    title = models.CharField(max_length=120)
    icon = models.CharField(max_length=40, default='dns')
    description = models.TextField()
    skills = models.JSONField(default=list)
    is_featured_strip = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f'{self.code} — {self.title}'


class ContactMessage(models.Model):
    """Inbound messages submitted via the Contact page."""

    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} — {self.subject}'


class KnowledgeChunk(models.Model):
    """Grounded Q&A knowledge chunks used by the Studio Guide SLM/QA engine."""

    STATE_CHOICES = [
        ('WELCOME', 'WELCOME'),
        ('EXPLAINING', 'EXPLAINING'),
        ('SUCCESS', 'SUCCESS'),
        ('IDLE', 'IDLE'),
    ]

    topic = models.CharField(max_length=120)
    keywords = models.JSONField(default=list, help_text='Trigger keywords/phrases for fast matching')
    answer = models.TextField()
    state = models.CharField(max_length=20, choices=STATE_CHOICES, default='EXPLAINING')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.topic
