from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from rest_framework.authentication import SessionAuthentication
from rest_framework import status

from .models import WhatIDoContent, ServiceItem
from .management_serializers import (
    WhatIDoManagementSerializer,
    ServiceItemManagementSerializer,
)


class WhatIDoManagementView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_content(self):
        return WhatIDoContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

    def get(self, request):
        content = self.get_content()

        if content is None:
            return Response(
                {"message": "What I Do content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = WhatIDoManagementSerializer(
            content,
            context={"request": request}
        )
        return Response(serializer.data)

    def patch(self, request):
        content = self.get_content()

        if content is None:
            return Response(
                {"message": "What I Do content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = WhatIDoManagementSerializer(
            content,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()
            return Response({
                "message": "What I Do section updated successfully.",
                "data": serializer.data
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ServiceItemListCreateView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_content(self):
        return WhatIDoContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

    def get(self, request):
        content = self.get_content()

        if content is None:
            return Response(
                {"message": "What I Do content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        services = content.services.all().order_by("display_order", "id")
        serializer = ServiceItemManagementSerializer(services, many=True)

        return Response(serializer.data)

    def post(self, request):
        content = self.get_content()

        if content is None:
            return Response(
                {"message": "What I Do content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ServiceItemManagementSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(section=content)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ServiceItemDetailView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_service(self, pk):
        return ServiceItem.objects.filter(pk=pk).first()

    def patch(self, request, pk):
        service = self.get_service(pk)

        if service is None:
            return Response(
                {"message": "Service not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ServiceItemManagementSerializer(
            service,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        service = self.get_service(pk)

        if service is None:
            return Response(
                {"message": "Service not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        service.delete()

        return Response(
            {"message": "Service deleted successfully."},
            status=status.HTTP_200_OK
        )