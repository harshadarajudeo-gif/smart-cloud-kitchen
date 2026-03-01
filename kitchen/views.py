from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Restaurant, Order
from django.db.models import Count

@api_view(['GET'])
def health_check(request):
    return Response({"status": "Kitchen Running"})

@api_view(['GET'])
def order_count(request):
    count = Order.objects.count()
    return Response({"total_orders": count})