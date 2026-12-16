from rest_framework import serializers
from .models import AboutContent


class AboutManagementSerializer(serializers.ModelSerializer):

    class Meta:
        model = AboutContent
        fields = [
            "heading",
            "intro_title",
            "short_intro",
            "full_name",
            "email",
            "location",
            "cv_file",
            "updated_at",
        ]

        read_only_fields = ["updated_at"]