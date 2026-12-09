from rest_framework import serializers
from .models import Client, Project, Task, Timesheet

class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = '__all__'

class ProjectSerializer(serializers.ModelSerializer):
    client_name = serializers.CharField(source = 'client.name', read_only = True)
    class Meta:
        model = Project
        fields = '__all__'

class TaskSerializer(serializers.ModelSerializer):
    project_name = serializers.CharField(source = 'project.name', read_only = True)
    assigned_name = serializers.CharField(source = 'assigned_to.name', read_only = True, allow_null= True, default= None)
    class Meta:
        model = Task
        fields = '__all__'

class TimesheetSerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(source = 'employee.name', read_only = True)
    project_name = serializers.CharField(source = 'project.name', read_only = True)
    class Meta:
        model = Timesheet
        fields = '__all__'
