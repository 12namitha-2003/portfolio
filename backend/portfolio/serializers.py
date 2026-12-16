
from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):

    image = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "description",
            "technologies",
            "image",
            "github_url",
            "live_demo_url",
            "is_featured",
            "display_order",
        ]

    def get_image(self, obj):
        request = self.context.get("request")

        if obj.image:
            image_url = obj.image.url

            if request:
                return request.build_absolute_uri(image_url)

            return image_url

        return None
