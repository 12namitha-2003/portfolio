
from django.core.mail import send_mail
from django.conf import settings

from rest_framework.generics import RetrieveAPIView, CreateAPIView
from rest_framework.exceptions import NotFound

from .models import ContactContent
from .serializers import (
    ContactContentSerializer,
    ContactMessageSerializer,
)


class ContactDetailView(RetrieveAPIView):
    serializer_class = ContactContentSerializer

    def get_object(self):
        contact = ContactContent.objects.filter(
            is_active=True
        ).first()

        if not contact:
            raise NotFound("Contact details are not available.")

        return contact


class ContactMessageCreateView(CreateAPIView):
    serializer_class = ContactMessageSerializer

    def perform_create(self, serializer):
        message = serializer.save()

        contact = ContactContent.objects.filter(
            is_active=True
        ).first()

        if contact:
            send_mail(
                subject=f"New Portfolio Message from {message.name}",
                message=(
                    f"Name: {message.name}\n"
                    f"Email: {message.email}\n\n"
                    f"Message:\n{message.message}"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[contact.email],
                fail_silently=True,
            )
