
from django.contrib import admin
from .models import (
    ResumeContent,
    Education,
    Experience,
    SkillCategory,
    Skill
)


class EducationInline(admin.TabularInline):
    model = Education
    extra = 1
    fields = (
        "degree",
        "institution",
        "start_year",
        "end_year",
        "description",
        "display_order",
        "is_active",
    )


class ExperienceInline(admin.StackedInline):
    model = Experience
    extra = 1


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    fields = (
        "name",
        "icon",
        "display_order",
        "is_active",
    )


class SkillCategoryInline(admin.StackedInline):
    model = SkillCategory
    extra = 1
    show_change_link = True


@admin.register(ResumeContent)
class ResumeContentAdmin(admin.ModelAdmin):
    list_display = (
        "heading",
        "is_active",
        "updated_at",
    )

    readonly_fields = ("updated_at",)

    fieldsets = (
        ("Resume Heading", {
            "fields": (
                "heading",
                "background_heading",
            )
        }),

        ("Download CV", {
            "fields": ("cv_file",)
        }),

        ("Settings", {
            "fields": (
                "is_active",
                "updated_at",
            )
        }),
    )

    inlines = [
        EducationInline,
        ExperienceInline,
        SkillCategoryInline,
    ]


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "resume",
        "display_order",
        "is_active",
    )

    inlines = [SkillInline]
