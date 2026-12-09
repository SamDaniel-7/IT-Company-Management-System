from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class Department(models.Model):
    name = models.CharField(max_length= 100, unique=True)

class Employee(models.Model):
    user = models.OneToOneField(User, on_delete= models.CASCADE, null= True, blank= True)
    emp_code = models.CharField(max_length= 100, unique=True)
    name = models.CharField(max_length= 100)
    department = models.ForeignKey(Department, on_delete= models.CASCADE)
    role = models.CharField(max_length=100)
    system_role = models.CharField(max_length= 100, default= "Employee")

class LeaveRequest(models.Model):
    employee = models.ForeignKey(Employee, on_delete= models.CASCADE)
    leave_type = models.CharField(max_length= 100, default="Casual")
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length= 100, default= "Pending")