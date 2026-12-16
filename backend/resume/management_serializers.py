
from rest_framework import serializers
from .models import (
    ResumeContent,
    Education,
    Experience,
    SkillCategory,
    Skill,
)


class EducationManagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = [
            "id",
            "degree",
            "institution",
            "start_year",
            "end_year",
            "description",
            "display_order",
            "is_active",
        ]
        read_only_fields = ["id"]


class ExperienceManagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = [
            "id",
            "job_title",
            "company",
            "start_date",
            "end_date",
            "description",
            "display_order",
            "is_active",
        ]
        read_only_fields = ["id"]


class SkillManagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = [
            "id",
            "name",
            "icon",
            "display_order",
            "is_active",
        ]
        read_only_fields = ["id"]


class SkillCategoryManagementSerializer(serializers.ModelSerializer):
    skills = SkillManagementSerializer(many=True, read_only=True)

    class Meta:
        model = SkillCategory
        fields = [
            "id",
            "name",
            "display_order",
            "is_active",
            "skills",
        ]
        read_only_fields = ["id", "skills"]


class ResumeManagementSerializer(serializers.ModelSerializer):
    educations = EducationManagementSerializer(many=True, read_only=True)
    experiences = ExperienceManagementSerializer(many=True, read_only=True)
    skill_categories = SkillCategoryManagementSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = ResumeContent
        fields = [
            "id",
            "heading",
            "background_heading",
            "cv_file",
            "updated_at",
            "educations",
            "experiences",
            "skill_categories",
        ]
        read_only_fields = ["id", "updated_at"]
