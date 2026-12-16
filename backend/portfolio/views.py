
from rest_framework.generics import ListAPIView
from .models import Project
from .serializers import ProjectSerializer


class ProjectListView(ListAPIView):

    serializer_class = ProjectSerializer

    def get_queryset(self):
        return Project.objects.filter(
            is_active=True
        ).order_by(
            "-is_featured",
            "display_order",
            "-created_at"
        )
