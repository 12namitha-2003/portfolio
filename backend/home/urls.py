
from django.urls import path
from .views import HomeContentView
from .management_views import HomeManagementView


urlpatterns = [
    path("", HomeContentView.as_view(), name="home-content"),
    path("manage/", HomeManagementView.as_view(), name="home-management"),
]
