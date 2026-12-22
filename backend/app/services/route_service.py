import math
import random
from typing import Dict, Any

class RouteOptimizationService:
    @staticmethod
    def calculate_distance_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
        # Haversine formula calculation
        R = 6371.0
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return round(R * c, 2)

    @classmethod
    def optimize_route(cls, origin_name: str, destination_name: str, criteria: str = "Fastest") -> Dict[str, Any]:
        # Pre-configured coordinate dictionary for popular hubs & default fallback simulator
        locations = {
            "New York": (40.7128, -74.0060),
            "Chicago": (41.8781, -87.6298),
            "Los Angeles": (34.0522, -118.2437),
            "Houston": (29.7604, -95.3698),
            "Miami": (25.7617, -80.1918),
            "Seattle": (47.6062, -122.3321),
            "Dallas": (32.7767, -96.7970),
            "San Francisco": (37.7749, -122.4194)
        }

        lat1, lon1 = locations.get(origin_name, (40.7128, -74.0060))
        lat2, lon2 = locations.get(destination_name, (41.8781, -87.6298))

        base_dist = cls.calculate_distance_km(lat1, lon1, lat2, lon2)
        if base_dist == 0:
            base_dist = 150.0

        # Adjust factor based on criteria
        if criteria == "Shortest":
            dist = base_dist
            speed = 60  # km/h
        elif criteria == "Fuel Efficient":
            dist = round(base_dist * 1.05, 2)
            speed = 70  # km/h
        else:  # Fastest
            dist = round(base_dist * 1.1, 2)
            speed = 90  # km/h

        est_mins = int((dist / speed) * 60)

        # Generate sample waypoints along the line
        num_points = 5
        waypoints = []
        for i in range(1, num_points):
            ratio = i / num_points
            w_lat = round(lat1 + (lat2 - lat1) * ratio + random.uniform(-0.05, 0.05), 4)
            w_lng = round(lon1 + (lon2 - lon1) * ratio + random.uniform(-0.05, 0.05), 4)
            waypoints.append({"lat": w_lat, "lng": w_lng, "name": f"Waypoint {i}"})

        return {
            "name": f"Route {origin_name} to {destination_name} ({criteria})",
            "origin_name": origin_name,
            "origin_lat": lat1,
            "origin_lng": lon1,
            "destination_name": destination_name,
            "destination_lat": lat2,
            "destination_lng": lon2,
            "distance_km": dist,
            "estimated_time_mins": est_mins,
            "route_type": criteria,
            "waypoints": waypoints,
            "polyline": f"{lat1},{lon1}|{lat2},{lon2}"
        }

route_service = RouteOptimizationService()
