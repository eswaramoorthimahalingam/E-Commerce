from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.views.decorators.csrf import csrf_exempt
from .models import userLogins
from .serializers import UserSerializer, RegisterSerializer
from rest_framework import status, permissions
from django.contrib.auth import authenticate

# Create your views here.
@csrf_exempt
@api_view(['POST'])
def registerApi(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({
            "message": "Registration successful",
            "user": UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@csrf_exempt
@api_view(['POST'])
def loginApi(request):
    email = request.data.get('email')
    password = request.data.get('password')

    try:
        user = userLogins.objects.get(email=email)
        if user.check_password(password):
            return Response({
                "message": "Login successful",
                "user": UserSerializer(user).data
            }, status=200)
        else:
            return Response({"error": "Invalid password"}, status=400)
    except userLogins.DoesNotExist:
        return Response({"error": "User not found"}, status=400)

@csrf_exempt
@api_view(['GET'])
def profileApi(request):
    email = request.query_params.get('email') or request.GET.get('email')
    if not email:
        return Response({"error": "Email is required"}, status=400)

    try:
        user = userLogins.objects.get(email=email)
        return Response(UserSerializer(user).data)
    except userLogins.DoesNotExist:
        return Response({"error": "User not found"}, status=404)