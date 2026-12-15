from django.contrib import admin
from .models import (
    Certification,
    ContactMessage,
    Education,
    Experience,
    JourneyMilestone,
    KnowledgeChunk,
    Profile,
    Project,
    SkillDomain,
)

admin.site.register(Profile)
admin.site.register(JourneyMilestone)
admin.site.register(Education)
admin.site.register(Certification)
admin.site.register(Project)
admin.site.register(Experience)
admin.site.register(SkillDomain)
admin.site.register(KnowledgeChunk)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')
