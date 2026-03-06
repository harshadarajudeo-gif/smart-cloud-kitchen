from django.contrib import admin
from django.urls import path
from kitchen import views


urlpatterns = [

    # Admin Panel
    path('admin/', admin.site.urls),

    # Website Pages
    path('', views.home, name='home'),

    path('menu/', views.menu, name='menu'),

    path('about/', views.about, name='about'),

    path('contact/', views.contact, name='contact'),

    path('cart/', views.cart, name='cart'),

    path('checkout/', views.checkout, name='checkout'), 
    
    path("order-success/", views.order_success, name="order_success"),

] 
