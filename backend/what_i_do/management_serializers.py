from rest_framework import serializers
from .models import WhatIDoContent, ServiceItem


class ServiceItemManagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceItem
        fields = [
            "id",
            "title",
            "description",
            "icon",
            "display_order",
            "is_active",
        ]
        read_only_fields = ["id"]


class WhatIDoManagementSerializer(serializers.ModelSerializer):
    services = ServiceItemManagementSerializer(many=True, read_only=True)

    class Meta:
        model = WhatIDoContent
        fields = [
            "id",
            "heading",
            "background_heading",
            "github_url",
            "linkedin_url",
            "hackerrank_url",
            "leetcode_url",
            "services",
            "updated_at",
        ]
        read_only_fields = ["id", "updated_at", "services"]