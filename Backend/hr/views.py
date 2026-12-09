from django.shortcuts import render
from django.contrib.auth import  authenticate
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import viewsets
from .models import Department, Employee, LeaveRequest
from .serializers import DepartmentSerializer, EmployeeSerializer, LeaveRequestSerializer

class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer

class employeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

class LeaveRequestViewSet(viewsets.ModelViewSet):
    queryset = LeaveRequest.objects.all()
    serializer_class = LeaveRequestSerializer

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self,request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username= username, password= password)

        if user:
            token = RefreshToken.for_user(user)
            emp = Employee.objects.filter(user= user).first()
            return Response({
                "access": str(token.access_token),
                "username": user.username,
                "emp_id": emp.id if emp else None,
                "name": emp.name if emp else user.username,
                "system_role": emp.system_role if emp else ("Admin" if user.is_superuser else "Employee"),
            })
        return Response({"error": "Invalid username or Password"}, status= 400)
