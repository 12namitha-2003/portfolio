
from django.urls import path
from .views import ResumeView

from .management_views import (
    ResumeManagementView,
    EducationListCreateView,
    EducationDetailView,
    ExperienceListCreateView,
    ExperienceDetailView,
    SkillCategoryListCreateView,
    SkillCategoryDetailView,
    SkillListCreateView,
    SkillDetailView,
)

urlpatterns = [
    # Existing public API
    path("", ResumeView.as_view(), name="resume"),

    # Resume information
    path("manage/", ResumeManagementView.as_view(), name="resume-manage"),

    # Education
    path("manage/education/", EducationListCreateView.as_view()),
    path("manage/education/<int:pk>/", EducationDetailView.as_view()),

    # Experience
    path("manage/experience/", ExperienceListCreateView.as_view()),
    path("manage/experience/<int:pk>/", ExperienceDetailView.as_view()),

    # Skill categories
    path("manage/skill-categories/", SkillCategoryListCreateView.as_view()),
    path(
        "manage/skill-categories/<int:pk>/",
        SkillCategoryDetailView.as_view()
    ),

    # Individual skills within a category
    path(
        "manage/skill-categories/<int:category_id>/skills/",
        SkillListCreateView.as_view()
    ),
    path(
        "manage/skill-categories/<int:category_id>/skills/<int:pk>/",
        SkillDetailView.as_view()
    ),
]
