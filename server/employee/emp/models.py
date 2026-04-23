from django.db import models


# Create your models here.
class Employee(models.Model):
    name=models.CharField(max_length=100)
    age=models.PositiveIntegerField()
    salary=models.IntegerField()
    email=models.EmailField()
    picture=models.ImageField(upload_to="employee_img")