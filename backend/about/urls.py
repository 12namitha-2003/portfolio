
from django.urls import path
from .views import AboutContentView
from .management_views import AboutManagementView

urlpatterns = [

    path("", AboutContentView.as_view(), name="about-content"),
      path("manage/", AboutManagementView.as_view(), name="about-management"),
]
