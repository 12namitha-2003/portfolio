
from django.urls import path
from .views import (
    ProfilePhotoView,
    ProfilePhotoManagementView,
)

urlpatterns = [
    
    path("", ProfilePhotoView.as_view(), name="profile-photo"),
    path(
        "manage/",
        ProfilePhotoManagementView.as_view(),
        name="profile-photo-manage"
    ),
    
]
