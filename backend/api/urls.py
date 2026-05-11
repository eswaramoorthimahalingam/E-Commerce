from django.urls import path
from .views import loginApi, registerApi, profileApi

urlpatterns = [
    path('register/', registerApi, name="registerapi"),
    path('login/', loginApi, name="loginapi"),
    path('profile/', profileApi, name="profileapi"),
]