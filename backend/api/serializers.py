from rest_framework.serializers import ModelSerializer
from .models import userLogins

class UserSerializer(ModelSerializer):
    """Serializer for reading user data (excludes password)"""
    class Meta:
        model = userLogins
        fields = ['id', 'username', 'email', 'created_at']
        read_only_fields = ['id', 'created_at']

class RegisterSerializer(ModelSerializer):
    """Serializer for user registration (includes password)"""
    class Meta:
        model = userLogins
        fields = ['username', 'email', 'password']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = userLogins(**validated_data)
        user.set_password(password)
        user.save()
        return user