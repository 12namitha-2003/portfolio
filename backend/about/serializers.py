
from rest_framework import serializers
from .models import AboutContent


class AboutContentSerializer(serializers.ModelSerializer):

    class Meta:
        model = AboutContent

        fields = [
            "id",
            "heading",
            "short_intro",
            "full_name",
            "email",
            "location",
            "cv_file",
            "is_active",
            "updated_at",
            "intro_title",
        ]
