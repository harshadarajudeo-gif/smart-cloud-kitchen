from django.shortcuts import render, redirect
from .models import MenuItem, Order, OrderItem
import json


# Home page
def home(request):

    items = MenuItem.objects.all()[:3]

    return render(request, "kitchen/home.html", {"items": items})


# Menu page
def menu(request):

    items = MenuItem.objects.all()

    return render(request, "kitchen/menu.html", {"items": items})


# About page
def about(request):

    return render(request, "kitchen/about.html")


# Contact page
def contact(request):

    return render(request, "kitchen/contact.html")


# Cart page
def cart(request):

    return render(request, "kitchen/cart.html")


# Checkout page
def checkout(request):

    if request.method == "POST":

        name = request.POST.get("name")
        phone = request.POST.get("phone")
        address = request.POST.get("address")
        payment_method = request.POST.get("payment_method")

        cart_json = request.POST.get("cart")

        # Prevent JSON error if cart empty
        if not cart_json:
            return redirect("menu")

        try:
            cart_items = json.loads(cart_json)
        except json.JSONDecodeError:
            return redirect("menu")

        # Create order
        order = Order.objects.create(
            customer_name=name,
            phone=phone,
            address=address,
            total_price=0
        )

        total = 0

        for item in cart_items:

            try:
                menu_item = MenuItem.objects.get(name=item["name"])
            except MenuItem.DoesNotExist:
                continue

            quantity = item["quantity"]

            price = menu_item.price * quantity

            OrderItem.objects.create(
                order=order,
                menu_item=menu_item,
                quantity=quantity,
                price=price
            )

            total += price

        order.total_price = total
        order.save()

        return redirect("order_success")

    return render(request, "kitchen/checkout.html")


# Order success page
def order_success(request):

    return render(request, "kitchen/order_success.html")