
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import NotFound

from .models import WhatIDoContent
from .serializers import WhatIDoContentSerializer


class WhatIDoView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        content = WhatIDoContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

        if content is None:
            raise NotFound(
                "What I Do content has not been created."
            )

        serializer = WhatIDoContentSerializer(content)

        return Response(serializer.data)
