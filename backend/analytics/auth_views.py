
import json

from django.http import JsonResponse
from django.views.decorators.http import require_GET, require_POST
from django.views.decorators.csrf import ensure_csrf_cookie, csrf_protect
from django.contrib.auth import authenticate, login, logout
from django.middleware.csrf import get_token, rotate_token


@ensure_csrf_cookie
@require_GET
def csrf_view(request):
    token = get_token(request)

    response = JsonResponse({
        "csrfToken": token
    })

    response["Access-Control-Allow-Credentials"] = "true"
    return response


@csrf_protect
@require_POST
def login_view(request):
    try:
        data = json.loads(request.body)

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return JsonResponse({
                "error": "Username and password are required."
            }, status=400)

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is None:
            return JsonResponse({
                "error": "Invalid username or password."
            }, status=401)

        if not user.is_active or not user.is_staff:
            return JsonResponse({
                "error": "You are not authorized to access the dashboard."
            }, status=403)

        login(request, user)
        rotate_token(request)

        return JsonResponse({
            "message": "Login successful.",
            "username": user.username,
            "csrfToken": get_token(request)
        })

    except json.JSONDecodeError:
        return JsonResponse({
            "error": "Invalid JSON request."
        }, status=400)


@csrf_protect
@require_POST
def logout_view(request):
    logout(request)

    return JsonResponse({
        "message": "Logged out successfully."
    })


@require_GET
def admin_me_view(request):
    if not request.user.is_authenticated:
        return JsonResponse({
            "authenticated": False,
            "error": "You are not logged in."
        }, status=401)

    if not request.user.is_active or not request.user.is_staff:
        return JsonResponse({
            "authenticated": False,
            "error": "You are not authorized."
        }, status=403)

    return JsonResponse({
        "authenticated": True,
        "username": request.user.username,
        "is_staff": request.user.is_staff
    })
