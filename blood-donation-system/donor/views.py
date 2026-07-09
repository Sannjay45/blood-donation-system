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


def why_donate(request):
    return render(request, "whydonate.html")

def can_you_donate(request):
    return render(request, "canyoudonate.html")


def blog(request):
    return render(request, "blog.html")

from .models import Donor

def find_donor(request):
    blood = request.GET.get("blood_type")

    print("Blood Group Received:", blood)

    donors = Donor.objects.filter(blood_type=blood)

    print("Number of donors:", donors.count())

    return render(request, "donor_result.html", {
        "donors": donors
    })

from .models import BloodBooking
from django.contrib import messages

def prebook_blood(request):
    if request.method == "POST":
        BloodBooking.objects.create(
            patient_name=request.POST["patient_name"],
            phone=request.POST["phone"],
            email=request.POST["email"],
            blood_type=request.POST["blood_type"],
            units=request.POST["units"],
            hospital=request.POST["hospital"],
            booking_date=request.POST["booking_date"],
        )

        messages.success(request, "Blood Booked Successfully!")
        return redirect("prebook_blood")

    return render(request, "bloodbooking.html")

from .models import Donor
from django.contrib import messages

def book_schedule(request):
    if request.method == "POST":
        Donor.objects.create(
            name=request.POST["name"],
            phone=request.POST["phone"],
            email=request.POST["email"],
            blood_type=request.POST["blood_type"],
            city=request.POST["city"],
            state=request.POST["state"],
        )

        messages.success(request, "Thank you! Your donation has been scheduled. We will contact you with further details.")
        return redirect("book_schedule")

    return render(request, "book_schedule.html")
