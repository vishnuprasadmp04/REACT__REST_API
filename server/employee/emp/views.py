from django.shortcuts import render,redirect
from rest_framework.response import Response
from emp.models import *
from emp.serializers import *
from rest_framework.viewsets import ModelViewSet

# Create your views here.


class EmployeeView(ModelViewSet):
    queryset=Employee.objects.all()
    serializer_class=EmployeeSerializer