from django.urls import path
from . import views

urlpatterns = [
    path('books/', views.book_list, name='book-list'),
    path('books/<int:pk>/', views.book_detail, name='book-detail'),
    path('books/process/', views.process_book, name='process-book'),
    path('books/<int:pk>/recommendations/', views.get_recommendations, name='get-recommendations'),
    path('query/', views.ask_question, name='ask-question'),
]
