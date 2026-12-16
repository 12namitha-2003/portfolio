
from rest_framework import serializers
from .models import HomeContent


class HomeManagementSerializer(serializers.ModelSerializer):

    background_image = serializers.ImageField(
        required=False,
        allow_null=True
    )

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
        ]
        read_only_fields = ["id"]
