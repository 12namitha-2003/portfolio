
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/home/', include('home.urls')),
    path('api/profile-photo/', include('profile_photo.urls')),
    path('api/about/', include('about.urls')),
    path('api/what-i-do/', include('what_i_do.urls')),
    path('api/resume/', include('resume.urls')),
    path('api/projects/', include('portfolio.urls')),
    path('api/contact/', include('contact.urls')),
    path('api/analytics/', include('analytics.urls')),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )
