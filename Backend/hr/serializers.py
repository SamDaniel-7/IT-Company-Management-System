from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Department, Employee, LeaveRequest

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

class EmployeeSerializer(serializers.ModelSerializer):
    department_name = serializers.CharField(source = 'department.name', read_only = True)
    username = serializers.CharField(write_only= True, required= False)
    password = serializers.CharField(write_only= True, required= False)
    class Meta:
        model = Employee
        fields = '__all__'

    def validate_username(self, value):
        if value and User.objects.filter(username=value).exists():
            raise serializers.ValidationError("A user with this username already exists.")
        return value

    def create(self, validated_data):
        username = validated_data.pop('username', None)
        password = validated_data.pop('password', None)
        if username and password:
            user = User.objects.create_user(username= username, password= password)
            validated_data['user'] = user
        return super().create(validated_data)

class LeaveRequestSerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(source = 'employee.name', read_only = True)
    class Meta:
        model = LeaveRequest
        fields = '__all__'