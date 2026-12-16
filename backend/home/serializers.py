
from rest_framework import serializers
from .models import HomeContent


class HomeContentSerializer(serializers.ModelSerializer):

    class Meta:
        model = HomeContent

        fields = [
            "id",
            "welcome_text",
            "name",
            "profession",
            "animation_text_1",
            "animation_text_2",
            "background_image",
            "background_video",
            "is_active",
            "updated_at",
        ]
