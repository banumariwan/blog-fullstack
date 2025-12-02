from django.contrib import admin
from .models import Post, Category

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'created']
    search_fields = ['title']




@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    search_fields = ['title']