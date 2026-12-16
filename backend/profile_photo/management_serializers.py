
from rest_framework import serializers
from .models import ProfilePhoto


class ProfilePhotoManagementSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProfilePhoto
        fields = [
            "photo",
            "updated_at",
        ]
        read_only_fields = ["updated_at"]
