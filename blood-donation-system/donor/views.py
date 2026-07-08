from django.shortcuts import render, redirect
from django.contrib import messages
from .models import User

def home(request):
    return render(request, 'index.html')

def about(request):
    return render(request, 'about.html')

def contact(request):
    return render(request, 'contact.html')


def register(request):
    if request.method == "POST":
        full_name = request.POST['full_name']
        phone = request.POST['phone']
        email = request.POST['email']
        password = request.POST['password']

        User.objects.create(
            full_name=full_name,
            phone=phone,
            email=email,
            password=password
        )

        messages.success(request, "Registration Successful!")
        return redirect('login')

    return render(request, 'register.html')

def login_view(request):

    if request.method == "POST":

        email = request.POST['email']
        password = request.POST['password']

        user = User.objects.filter(
            email=email,
            password=password
        ).first()

        if user:
            messages.success(request, "Login Successful!")
            return redirect('home')

        else:
            messages.error(request, "Incorrect Email or Password!")

    return render(request, 'login.html')
    return redirect('home')

def can_you_donate(request):
    return render(request, "canyoudonate.html")


def logout_view(request):
    request.session.flush()
    return redirect("login")

    