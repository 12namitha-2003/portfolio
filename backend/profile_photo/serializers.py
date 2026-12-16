
from rest_framework import serializers
from .models import ProfilePhoto


class ProfilePhotoSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProfilePhoto
        fields = ["id", "photo", "updated_at"]
