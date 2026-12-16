
from rest_framework import generics
from rest_framework.permissions import IsAdminUser
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import (
    MultiPartParser,
    FormParser,
    JSONParser,
)

from .models import Project
from .management_serializers import ProjectManagementSerializer


class ProjectManagementListCreateView(generics.ListCreateAPIView):
    queryset = Project.objects.all().order_by(
        "display_order", "-created_at"
    )

    serializer_class = ProjectManagementSerializer

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]


class ProjectManagementDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    queryset = Project.objects.all()

    serializer_class = ProjectManagementSerializer

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]
