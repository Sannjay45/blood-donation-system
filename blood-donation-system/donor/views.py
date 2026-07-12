from django.http import JsonResponse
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

from django.http import JsonResponse
from .models import Donor

from django.http import JsonResponse
from .models import Donor

def donor_api(request):
    donors = Donor.objects.all()

    data = []

    for donor in donors:
        data.append({
            "id": donor.donor_id,
            "name": donor.name,
            "phone": donor.phone,
            "email": donor.email,
            "blood_type": donor.blood_type,
            "city": donor.city,
            "state": donor.state,
            "created_at": donor.created_at.strftime("%Y-%m-%d %H:%M:%S"),
        })

    return JsonResponse(data, safe=False)


from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import User

@csrf_exempt
def login_api(request):

    if request.method == "POST":

        data = json.loads(request.body)

        email = data.get("email")
        password = data.get("password")


        user = User.objects.filter(
            email=email,
            password=password
        ).first()


        if user:

            return JsonResponse({
                "status": "success",
                "message": "Login Successful",
                "username": user.full_name
            })


        return JsonResponse({
            "status": "failed",
            "message": "Invalid Email or Password"
        })


    return JsonResponse({
        "message": "Only POST Allowed"
    })

from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def register_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        User.objects.create(
            full_name=data["full_name"],
            phone=data["phone"],
            email=data["email"],
            password=data["password"]
        )

        return JsonResponse({
            "status": "success",
            "message": "Registration Successful"
        })

    return JsonResponse({"message": "Only POST Allowed"})


from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def donate_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        Donor.objects.create(
            name=data["name"],
            phone=data["phone"],
            email=data["email"],
            blood_type=data["blood_type"],
            city=data["city"],
            state=data["state"]
        )

        return JsonResponse({
            "status": "success",
            "message": "Thank you for donating!"
        })

    return JsonResponse({
        "status": "failed",
        "message": "POST only"
    })


from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse
from .models import BloodBooking
from django.http import JsonResponse
from .models import Donor

def donor_api(request):
    blood_type = request.GET.get("blood_type", "").strip().upper()

    if blood_type:
        donors = Donor.objects.filter(blood_type__iexact=blood_type)
    else:
        donors = Donor.objects.none()   # Return no donors if no blood group entered

    data = []

    for donor in donors:
        data.append({
            "id": donor.donor_id,
            "name": donor.name,
            "phone": donor.phone,
            "email": donor.email,
            "blood_type": donor.blood_type,
            "city": donor.city,
            "state": donor.state,
        })

    return JsonResponse(data, safe=False)


from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from .models import BloodBooking

@csrf_exempt
@csrf_exempt
def bookblood_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        booking = BloodBooking.objects.create(
            patient_name=data["patient_name"],
            phone=data["phone"],
            email=data["email"],
            blood_type=data["blood_type"],
            units=data["units"],
            hospital=data["hospital"],
            booking_date=data["booking_date"],
        )

        print("Saved Booking:", booking.booking_id)

        return JsonResponse({
            "status": "success",
            "message": "Blood Booked Successfully"
        })

    return JsonResponse({
        "status": "failed",
        "message": "POST only"
    })

def bookings_api(request):
    bookings = BloodBooking.objects.all()

    data = []

    for booking in bookings:
        data.append({
            "id": booking.booking_id,
            "patient_name": booking.patient_name,
            "phone": booking.phone,
            "email": booking.email,
            "blood_type": booking.blood_type,
            "units": booking.units,
            "hospital": booking.hospital,
            "booking_date": str(booking.booking_date),
        })

    return JsonResponse(data, safe=False)