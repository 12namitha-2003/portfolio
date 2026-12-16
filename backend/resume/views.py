
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.exceptions import NotFound

from .models import ResumeContent
from .serializers import ResumeContentSerializer


class ResumeView(APIView):

    def get(self, request):
        content = ResumeContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

        if content is None:
            raise NotFound(
                "Resume content has not been created."
            )

        serializer = ResumeContentSerializer(
            content,
            context={"request": request}
        )

        return Response(serializer.data)
