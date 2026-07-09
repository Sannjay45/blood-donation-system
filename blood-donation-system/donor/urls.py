from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
    path('register/', views.register, name='register'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
   path('can-you-donate/', views.can_you_donate, name='canyoudonate'),
   path('why-donate/', views.why_donate, name='whydonate'),
   path('blog/', views.blog, name='blog'),
   path("find-donor/", views.find_donor, name="find_donor"),
   path("prebook-blood/", views.prebook_blood, name="prebook_blood"),
   path("book-schedule/", views.book_schedule, name="book_schedule"),
]