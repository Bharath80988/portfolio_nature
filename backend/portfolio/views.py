import logging

from django.conf import settings
from django.core.mail import EmailMessage
from django.shortcuts import get_object_or_404
from django.utils.text import slugify
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

logger = logging.getLogger(__name__)

from .assistant_engine import answer_portfolio_question, get_slm_status, train_portfolio_slm
from .models import (
    Certification,
    Education,
    Experience,
    JourneyMilestone,
    KnowledgeChunk,
    Profile,
    Project,
    SkillDomain,
)
from .serializers import (
    CertificationSerializer,
    ContactMessageSerializer,
    EducationSerializer,
    ExperienceSerializer,
    JourneyMilestoneSerializer,
    KnowledgeChunkSerializer,
    ProfileSerializer,
    ProjectSerializer,
    SkillDomainSerializer,
)


@api_view(['GET'])
def portfolio_home(request):
    """Aggregate payload for Home & shared shell (Profile, featured projects, capabilities, experience preview)."""
    profile = Profile.objects.first()
    projects = Project.objects.filter(is_featured=True)[:3]
    skills = SkillDomain.objects.filter(is_featured_strip=False)[:2]
    experience = Experience.objects.filter(is_placeholder=False).first()

    return Response({
        'profile': ProfileSerializer(profile).data if profile else None,
        'featured_projects': ProjectSerializer(projects, many=True).data,
        'capability_preview': SkillDomainSerializer(skills, many=True).data,
        'experience_preview': ExperienceSerializer(experience).data if experience else None,
    })


@api_view(['GET'])
def about_view(request):
    profile = Profile.objects.first()
    milestones = JourneyMilestone.objects.all()
    return Response({
        'profile': ProfileSerializer(profile).data if profile else None,
        'milestones': JourneyMilestoneSerializer(milestones, many=True).data,
    })


@api_view(['GET'])
def education_view(request):
    education = Education.objects.first()
    certifications = Certification.objects.all()
    return Response({
        'education': EducationSerializer(education).data if education else None,
        'certifications': CertificationSerializer(certifications, many=True).data,
    })


@api_view(['GET'])
def project_list(request):
    projects = Project.objects.all()
    return Response(ProjectSerializer(projects, many=True).data)


@api_view(['GET'])
def project_detail(request, slug):
    project = get_object_or_404(Project, slug=slug)
    return Response(ProjectSerializer(project).data)


@api_view(['GET'])
def experience_view(request):
    items = Experience.objects.all()
    return Response(ExperienceSerializer(items, many=True).data)


@api_view(['GET'])
def expertise_view(request):
    domains = SkillDomain.objects.all()
    return Response(SkillDomainSerializer(domains, many=True).data)


@api_view(['POST'])
def contact_submit(request):
    serializer = ContactMessageSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    contact_msg = serializer.save()
    profile = Profile.objects.first()
    recipient = getattr(settings, 'CONTACT_RECIPIENT_EMAIL', None) or (
        profile.email if profile and profile.email else 'bharath622005@gmail.com'
    )

    email_sent = False
    try:
        email_body = (
            f"New message from your Portfolio (Let's Connect)\n\n"
            f"From: {contact_msg.name} <{contact_msg.email}>\n"
            f"Subject: {contact_msg.subject}\n\n"
            f"Message:\n{contact_msg.message}\n"
        )
        mail = EmailMessage(
            subject=f"[Portfolio] {contact_msg.subject}",
            body=email_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[recipient],
            reply_to=[contact_msg.email],
        )
        mail.send(fail_silently=False)
        email_sent = True
    except Exception as exc:
        logger.warning('Contact email delivery failed (message saved to DB): %s', exc)

    return Response(
        {
            'status': 'ok',
            'email_sent': email_sent,
            'message': (
                'Thanks for reaching out! Your message has been emailed to Bharath.'
                if email_sent
                else 'Thanks for reaching out! Your message has been saved.'
            ),
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['POST'])
def assistant_query(request):
    query = request.data.get('query', '')
    result = answer_portfolio_question(query)
    return Response(result, status=status.HTTP_200_OK)


@api_view(['GET'])
def studio_status(request):
    chunks = KnowledgeChunk.objects.all()
    return Response({
        'slm': get_slm_status(),
        'knowledge_chunks': KnowledgeChunkSerializer(chunks, many=True).data,
    })


@api_view(['POST'])
def studio_train(request):
    stats = train_portfolio_slm()
    return Response({'status': 'trained', 'slm': stats}, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
def studio_knowledge(request):
    if request.method == 'GET':
        chunks = KnowledgeChunk.objects.all()
        return Response(KnowledgeChunkSerializer(chunks, many=True).data)

    serializer = KnowledgeChunkSerializer(data=request.data)
    if serializer.is_valid():
        chunk = serializer.save()
        slm_stats = train_portfolio_slm()
        return Response(
            {'chunk': KnowledgeChunkSerializer(chunk).data, 'slm': slm_stats},
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def studio_knowledge_delete(request, pk):
    chunk = get_object_or_404(KnowledgeChunk, pk=pk)
    chunk.delete()
    slm_stats = train_portfolio_slm()
    return Response({'status': 'deleted', 'slm': slm_stats}, status=status.HTTP_200_OK)


@api_view(['POST'])
def studio_add_project(request):
    data = request.data.copy()
    if not data.get('slug') and data.get('title'):
        data['slug'] = slugify(data['title'])
    if not data.get('code'):
        count = Project.objects.count() + 1
        data['code'] = f'PROJECT // {count:02d}'

    serializer = ProjectSerializer(data=data)
    if serializer.is_valid():
        project = serializer.save()
        slm_stats = train_portfolio_slm()
        return Response(
            {'project': ProjectSerializer(project).data, 'slm': slm_stats},
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
