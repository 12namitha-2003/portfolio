
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import NotFound

from .models import AboutContent
from .serializers import AboutContentSerializer


class AboutContentView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        about_content = AboutContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

        if about_content is None:
            raise NotFound(
                "About Me content has not been created."
            )

        serializer = AboutContentSerializer(
            about_content,
            context={"request": request}
        )

        return Response(serializer.data)
