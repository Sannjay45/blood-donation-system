from django.urls import path
from . import views

urlpatterns = [
    # Landing & Authentication routes (First opens Register, like React)
    path('', views.root_view, name='root'),
    path('register/', views.register, name='register'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),

    # Protected main portal (accessible only after login)
    path('home/', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
    path('can-you-donate/', views.can_you_donate, name='canyoudonate'),
    path('why-donate/', views.why_donate, name='whydonate'),
    path('blog/', views.blog, name='blog'),
    path("find-donor/", views.find_donor, name="find_donor"),
    path("prebook-blood/", views.prebook_blood, name="prebook_blood"),
    path("book-schedule/", views.book_schedule, name="book_schedule"),
    path("send-touch-email/", views.send_touch_email, name="send_touch_email"),

    # REST API endpoints for React application
    path("api/donors/", views.donor_api, name="donor_api"),
    path("api/login/", views.login_api, name="login_api"),
    path("api/register/", views.register_api, name="register_api"),
    path("api/donate/", views.donate_api, name="donate_api"),
    path("api/bookblood/", views.bookblood_api, name="bookblood_api"),
    path("api/bookings/", views.bookings_api, name="bookings_api"),
]