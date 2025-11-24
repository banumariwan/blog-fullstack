from django.contrib.auth.models import AbstractUser
from django.db import models



class CustomUser(AbstractUser):
    bio = models.TextField(max_length=500, blank=True)
    age = models.PositiveIntegerField(default=0)
    role = models.CharField(max_length=100, blank=True,default='user')


