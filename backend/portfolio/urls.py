from django.urls import path
from . import views

urlpatterns = [
    path('portfolio/', views.portfolio_home, name='portfolio-home'),
    path('about/', views.about_view, name='about'),
    path('education/', views.education_view, name='education'),
    path('projects/', views.project_list, name='project-list'),
    path('projects/<slug:slug>/', views.project_detail, name='project-detail'),
    path('experience/', views.experience_view, name='experience'),
    path('expertise/', views.expertise_view, name='expertise'),
    path('contact/', views.contact_submit, name='contact-submit'),
    path('assistant/', views.assistant_query, name='assistant-query'),
    path('studio/status/', views.studio_status, name='studio-status'),
    path('studio/train/', views.studio_train, name='studio-train'),
    path('studio/knowledge/', views.studio_knowledge, name='studio-knowledge'),
    path('studio/knowledge/<int:pk>/', views.studio_knowledge_delete, name='studio-knowledge-delete'),
    path('studio/projects/', views.studio_add_project, name='studio-add-project'),
]
