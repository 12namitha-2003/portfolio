
import os
from urllib.parse import urlparse, parse_qsl, unquote

from .settings import *


# =====================================================
# PRODUCTION SECURITY
# =====================================================

DEBUG = False

SECRET_KEY = os.getenv("DJANGO_SECRET_KEY")

if not SECRET_KEY:
    raise ValueError("DJANGO_SECRET_KEY is required.")

ALLOWED_HOSTS = [
    host.strip()
    for host in os.getenv("DJANGO_ALLOWED_HOSTS", "").split(",")
    if host.strip()
]

if not ALLOWED_HOSTS:
    raise ValueError("DJANGO_ALLOWED_HOSTS is required.")


# =====================================================
# PRODUCTION DATABASE - NEON POSTGRESQL
# =====================================================

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is required.")

db_url = urlparse(DATABASE_URL)

if not db_url.hostname or not db_url.path:
    raise ValueError("Invalid DATABASE_URL.")

db_options = dict(parse_qsl(db_url.query))
db_options.setdefault("sslmode", "require")

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": unquote(db_url.path.lstrip("/")),
        "USER": unquote(db_url.username or ""),
        "PASSWORD": unquote(db_url.password or ""),
        "HOST": db_url.hostname,
        "PORT": db_url.port or 5432,
        "OPTIONS": db_options,

        # Serverless connection handling
        "CONN_MAX_AGE": 0,

        # Required for compatibility with transaction pooling
        "DISABLE_SERVER_SIDE_CURSORS": True,
    }
}


# =====================================================
# CLOUDINARY MEDIA STORAGE
# =====================================================

INSTALLED_APPS += [
    "cloudinary_storage",
    "cloudinary",
]

STORAGES = {
    "default": {
        "BACKEND": "cloudinary_storage.storage.MediaCloudinaryStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}


# =====================================================
# STATIC FILES
# =====================================================

STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"


# =====================================================
# WHITENOISE
# =====================================================

MIDDLEWARE.insert(
    1,
    "whitenoise.middleware.WhiteNoiseMiddleware"
)


# =====================================================
# CORS
# =====================================================

CORS_ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]

CORS_ALLOW_CREDENTIALS = True


# =====================================================
# CSRF
# =====================================================

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CSRF_TRUSTED_ORIGINS", "").split(",")
    if origin.strip()
]


# =====================================================
# SECURE SESSION AND CSRF COOKIES
# =====================================================

CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True

CSRF_COOKIE_SAMESITE = "None"
SESSION_COOKIE_SAMESITE = "None"

CSRF_COOKIE_HTTPONLY = False


# =====================================================
# HTTPS
# =====================================================

SECURE_PROXY_SSL_HEADER = (
    "HTTP_X_FORWARDED_PROTO",
    "https",
)

SECURE_SSL_REDIRECT = False

SECURE_CONTENT_TYPE_NOSNIFF = True

X_FRAME_OPTIONS = "DENY"



# =====================================================
# REDIS CACHE - UPSTASH
# =====================================================

CACHES = {
    "default": {
        "BACKEND": "portcore.upstash_cache.UpstashCache",
        "LOCATION": os.getenv("UPSTASH_REDIS_REST_URL"),
        "TIMEOUT": 600,
        "KEY_PREFIX": "namitha_portfolio",
    }
}