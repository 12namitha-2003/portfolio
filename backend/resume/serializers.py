
from rest_framework import serializers

from .models import (
    ResumeContent,
    Education,
    Experience,
    SkillCategory,
    Skill
)


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = [
            "id",
            "degree",
            "institution",
            "start_year",
            "end_year",
            "description",
        ]


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = [
            "id",
            "job_title",
            "company",
            "start_date",
            "end_date",
            "description",
        ]


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = [
            "id",
            "name",
            "icon",
        ]


class SkillCategorySerializer(serializers.ModelSerializer):
    skills = serializers.SerializerMethodField()

    class Meta:
        model = SkillCategory
        fields = [
            "id",
            "name",
            "skills",
        ]

    def get_skills(self, obj):
        skills = obj.skills.filter(
            is_active=True
        ).order_by("display_order", "id")

        return SkillSerializer(skills, many=True).data


class ResumeContentSerializer(serializers.ModelSerializer):
    educations = serializers.SerializerMethodField()
    experiences = serializers.SerializerMethodField()
    skill_categories = serializers.SerializerMethodField()
    cv_file = serializers.SerializerMethodField()

    class Meta:
        model = ResumeContent
        fields = [
            "id",
            "heading",
            "background_heading",
            "cv_file",
            "educations",
            "experiences",
            "skill_categories",
        ]

    def get_educations(self, obj):
        items = obj.educations.filter(
            is_active=True
        ).order_by("display_order", "id")

        return EducationSerializer(items, many=True).data

    def get_experiences(self, obj):
        items = obj.experiences.filter(
            is_active=True
        ).order_by("display_order", "id")

        return ExperienceSerializer(items, many=True).data

    def get_skill_categories(self, obj):
        items = obj.skill_categories.filter(
            is_active=True
        ).order_by("display_order", "id")

        return SkillCategorySerializer(items, many=True).data

    def get_cv_file(self, obj):
        request = self.context.get("request")

        if obj.cv_file:
            url = obj.cv_file.url

            if request:
                return request.build_absolute_uri(url)

            return url

        return None
