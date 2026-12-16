
from django.urls import path
from .views import ContactDetailView, ContactMessageCreateView


urlpatterns = [
    path("", ContactDetailView.as_view(), name="contact-detail"),
    path(
        "send/",
        ContactMessageCreateView.as_view(),
        name="contact-message-send",
    ),
]
