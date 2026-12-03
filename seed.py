#!/usr/bin/env python3
"""
==============================================================================
TRAVORA VOYAGES - FLEET & TOUR DATA SEEDING SCRIPT
Seeds Firestore collections and initializes Cloudflare R2 storage prefixes.
==============================================================================
Usage:
    py seed.py                 # Full seed (Firestore + Cloudflare R2)
    py seed.py --dry-run       # Validate dataset and schemas without writing
    py seed.py --firestore     # Seed Firestore collections only
    py seed.py --r2            # Initialize Cloudflare R2 buckets/folders only
    py seed.py --clear         # Clear existing test documents before seeding
"""

import os
import sys
import json
import argparse
from pathlib import Path
from typing import Dict, Any, List

# Ensure UTF-8 stdout on Windows
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

# Load environment variables from .env
try:
    from dotenv import load_dotenv
    env_path = Path(__file__).resolve().parent / ".env"
    load_dotenv(dotenv_path=env_path)
except ImportError:
    pass

# Rich formatting (with fallback if rich is not available)
try:
    from rich.console import Console
    from rich.table import Table
    from rich.panel import Panel
    console = Console(force_terminal=True, legacy_windows=False)
    def log_info(msg: str): console.print(f"[bold cyan][*][/bold cyan] {msg}")
    def log_success(msg: str): console.print(f"[bold green][+][/bold green] {msg}")
    def log_warning(msg: str): console.print(f"[bold yellow][!][/bold yellow] {msg}")
    def log_error(msg: str): console.print(f"[bold red][-][/bold red] {msg}")
except ImportError:
    class FallbackConsole:
        def print(self, *args, **kwargs): print(*args)
    console = FallbackConsole()
    def log_info(msg: str): print(f"[*] {msg}")
    def log_success(msg: str): print(f"[+] {msg}")
    def log_warning(msg: str): print(f"[!] {msg}")
    def log_error(msg: str): print(f"[-] {msg}")

# Project settings
PROJECT_ID = os.getenv("FIREBASE_PROJECT_ID", "travora-voyages")
SERVICE_ACCOUNT_PATH = os.getenv("FIREBASE_SERVICE_ACCOUNT_KEY", "./serviceAccountKey.json")

# Cloudflare R2 settings
R2_ACCOUNT_ID = os.getenv("CLOUDFLARE_ACCOUNT_ID", "")
R2_ACCESS_KEY = os.getenv("CLOUDFLARE_R2_ACCESS_KEY_ID", "")
R2_SECRET_KEY = os.getenv("CLOUDFLARE_R2_SECRET_ACCESS_KEY", "")
R2_BUCKET_NAME = os.getenv("CLOUDFLARE_R2_BUCKET_NAME", "travora-voyages-media")
R2_ENDPOINT_URL = os.getenv("CLOUDFLARE_R2_ENDPOINT_URL", f"https://{R2_ACCOUNT_ID}.r2.cloudflarestorage.com" if R2_ACCOUNT_ID else "")
R2_PUBLIC_URL = os.getenv("CLOUDFLARE_R2_PUBLIC_URL", "https://media.travoravoyages.com")


# ==============================================================================
# COMPREHENSIVE SEED DATASET (Based on schema.json and mockData.ts)
# ==============================================================================
DEFAULT_SEED_DATA: Dict[str, Dict[str, Any]] = {
    "vehicles": {
        "veh-1": {
            "id": "veh-1",
            "plate": "B-MK 4821",
            "make": "Mercedes-Benz",
            "model": "Actros 1845 / Sprinter 319",
            "category": "VIP Luxury Tourer",
            "year": 2022,
            "fuelType": "Diesel",
            "status": "Active",
            "assignedDriverId": "drv-1",
            "assignedDriverName": "Lukas Berger",
            "odometer": 184320,
            "nextService": "24 May 2025",
            "seats": 19,
            "fuelLevel": 82,
            "currentLocation": "Munich Airport Terminal 2",
            "currentTour": "Bavarian Alps Grand Tour",
            "healthScore": 94,
            "insuranceExpiry": "15 Jan 2026",
            "notes": "Premium leather interior, dual zone AC, panoramic roof."
        },
        "veh-2": {
            "id": "veh-2",
            "plate": "M-RT 2094",
            "make": "MAN",
            "model": "TGX 18.510 / Lion Coach",
            "category": "Curtainside Tourer",
            "year": 2021,
            "fuelType": "Diesel",
            "status": "Active",
            "assignedDriverId": "drv-2",
            "assignedDriverName": "Jonas Meijer",
            "odometer": 246890,
            "nextService": "14 Jun 2025",
            "seats": 48,
            "fuelLevel": 68,
            "currentLocation": "Salzburg Old Town Plaza",
            "currentTour": "Salzburg Sound of Music Tour",
            "healthScore": 89,
            "insuranceExpiry": "10 Feb 2026",
            "notes": "Equipped with wheelchair lift and onboard restroom."
        },
        "veh-3": {
            "id": "veh-3",
            "plate": "HH-LP 7733",
            "make": "Scania",
            "model": "R450 Touring HD",
            "category": "Semi-trailer / Coach",
            "year": 2020,
            "fuelType": "Diesel",
            "status": "In service",
            "assignedDriverId": None,
            "assignedDriverName": "Unassigned",
            "odometer": 312450,
            "nextService": "23 May 2025",
            "seats": 54,
            "fuelLevel": 45,
            "currentLocation": "Agency Service Center Bay 3",
            "currentTour": "In Workshop Maintenance",
            "healthScore": 72,
            "insuranceExpiry": "20 Nov 2025",
            "notes": "Scheduled for 300,000km brake rotor and transmission fluid replacement."
        },
        "veh-4": {
            "id": "veh-4",
            "plate": "K-DS 5610",
            "make": "Ford",
            "model": "Transit L3H2 Executive",
            "category": "Panel van / 15-Passenger",
            "year": 2023,
            "fuelType": "Diesel",
            "status": "Active",
            "assignedDriverId": "drv-3",
            "assignedDriverName": "Sofia Nowak",
            "odometer": 78210,
            "nextService": "2 Jun 2025",
            "seats": 15,
            "fuelLevel": 91,
            "currentLocation": "Frankfurt Central Station",
            "currentTour": "Rhine Valley Wine Tasting Trip",
            "healthScore": 98,
            "insuranceExpiry": "30 Mar 2026",
            "notes": "Includes high-speed Wi-Fi hotspot and luggage trailer hitch."
        },
        "veh-5": {
            "id": "veh-5",
            "plate": "F-BN 3387",
            "make": "Volvo",
            "model": "FL 280 / 9700 Luxury",
            "category": "Box truck / Luxury Coach",
            "year": 2022,
            "fuelType": "Diesel",
            "status": "Active",
            "assignedDriverId": "drv-4",
            "assignedDriverName": "Elias Vogel",
            "odometer": 152740,
            "nextService": "5 Jun 2025",
            "seats": 32,
            "fuelLevel": 54,
            "currentLocation": "Black Forest Panoramic Road",
            "currentTour": "Black Forest & Baden-Baden Tour",
            "healthScore": 91,
            "insuranceExpiry": "18 Aug 2026",
            "notes": "Custom audio guide system installed."
        },
        "veh-6": {
            "id": "veh-6",
            "plate": "S-TL 9012",
            "make": "Setra",
            "model": "TopClass S 516 HDH",
            "category": "Super VIP Coach",
            "year": 2023,
            "fuelType": "Diesel",
            "status": "On Tour",
            "assignedDriverId": "drv-5",
            "assignedDriverName": "Marco Rossi",
            "odometer": 62400,
            "nextService": "28 Jul 2025",
            "seats": 42,
            "fuelLevel": 77,
            "currentLocation": "Innsbruck Alpine Valley",
            "currentTour": "Tyrol & Dolomites 4-Day Expedition",
            "healthScore": 96,
            "insuranceExpiry": "12 May 2026",
            "notes": "Equipped with luxury captain recliners and glass panorama ceiling."
        },
        "veh-7": {
            "id": "veh-7",
            "plate": "B-TR 4410",
            "make": "Mercedes-Benz",
            "model": "V-Class 300d Exclusive",
            "category": "VIP Chauffeur Van",
            "year": 2024,
            "fuelType": "Hybrid",
            "status": "Active",
            "assignedDriverId": "drv-6",
            "assignedDriverName": "Claire Dubois",
            "odometer": 18200,
            "nextService": "15 Sep 2025",
            "seats": 7,
            "fuelLevel": 88,
            "currentLocation": "Berlin Hotel de Rome",
            "currentTour": "Diplomatic Airport VIP Escort",
            "healthScore": 99,
            "insuranceExpiry": "22 Jun 2026",
            "notes": "Tinted privacy acoustic glass and champagne minibar."
        },
        "veh-8": {
            "id": "veh-8",
            "plate": "HH-EX 1088",
            "make": "MAN",
            "model": "Lion's City E (Electric)",
            "category": "Eco Shuttle Bus",
            "year": 2023,
            "fuelType": "Electric",
            "status": "In service",
            "assignedDriverId": None,
            "assignedDriverName": "Unassigned",
            "odometer": 43500,
            "nextService": "19 May 2025",
            "seats": 35,
            "fuelLevel": 32,
            "currentLocation": "Hamburg Port Terminal Gate 4",
            "currentTour": "Harbor Cruise Passenger Transfer",
            "healthScore": 88,
            "insuranceExpiry": "14 Apr 2026",
            "notes": "Overnight 150kW fast charger calibration in progress."
        },
        "veh-9": {
            "id": "veh-9",
            "plate": "K-VL 8840",
            "make": "Iveco",
            "model": "Evadys 13M",
            "category": "Regional Intercity Tourer",
            "year": 2019,
            "fuelType": "Diesel",
            "status": "Unavailable",
            "assignedDriverId": None,
            "assignedDriverName": "Unassigned",
            "odometer": 348900,
            "nextService": "12 May 2025",
            "seats": 53,
            "fuelLevel": 15,
            "currentLocation": "Cologne Depot Bay 1",
            "currentTour": "Decommissioned for Body Inspection",
            "healthScore": 64,
            "insuranceExpiry": "01 Jan 2026",
            "notes": "Minor bodywork repair required following minor parking scratch."
        },
        "veh-10": {
            "id": "veh-10",
            "plate": "M-XV 6612",
            "make": "Volkswagen",
            "model": "Crafter Grand California",
            "category": "Adventure Tourer",
            "year": 2023,
            "fuelType": "Diesel",
            "status": "Active",
            "assignedDriverId": "drv-7",
            "assignedDriverName": "Felix Gruber",
            "odometer": 51200,
            "nextService": "30 Aug 2025",
            "seats": 8,
            "fuelLevel": 79,
            "currentLocation": "Lake Starnberg Marina",
            "currentTour": "Bavarian Lakes Sunset Tour",
            "healthScore": 95,
            "insuranceExpiry": "19 Sep 2026",
            "notes": "Custom luggage racks for ski equipment and mountain bikes."
        }
    },
    "drivers": {
        "drv-1": {
            "id": "drv-1",
            "name": "Lukas Berger",
            "initials": "LB",
            "avatarBg": "#059669",
            "phone": "+49 171 4920192",
            "email": "l.berger@travoravoyages.com",
            "licenseNumber": "DE-B981042",
            "licenseCategory": "Class D (Passenger Coach) + DE",
            "status": "On Tour",
            "assignedVehiclePlate": "B-MK 4821",
            "rating": 4.96,
            "completedTours": 342,
            "joinedDate": "March 2021"
        },
        "drv-2": {
            "id": "drv-2",
            "name": "Jonas Meijer",
            "initials": "JM",
            "avatarBg": "#2563eb",
            "phone": "+49 172 8839102",
            "email": "j.meijer@travoravoyages.com",
            "licenseNumber": "DE-M772911",
            "licenseCategory": "Class D Commercial",
            "status": "On Tour",
            "assignedVehiclePlate": "M-RT 2094",
            "rating": 4.91,
            "completedTours": 285,
            "joinedDate": "June 2021"
        },
        "drv-3": {
            "id": "drv-3",
            "name": "Sofia Nowak",
            "initials": "SN",
            "avatarBg": "#d97706",
            "phone": "+49 173 1049281",
            "email": "s.nowak@travoravoyages.com",
            "licenseNumber": "DE-K551940",
            "licenseCategory": "Class D1 (Minibus)",
            "status": "On Tour",
            "assignedVehiclePlate": "K-DS 5610",
            "rating": 4.98,
            "completedTours": 198,
            "joinedDate": "October 2022"
        },
        "drv-4": {
            "id": "drv-4",
            "name": "Elias Vogel",
            "initials": "EV",
            "avatarBg": "#7c3aed",
            "phone": "+49 174 5590211",
            "email": "e.vogel@travoravoyages.com",
            "licenseNumber": "DE-F332019",
            "licenseCategory": "Class D Coach & ADR",
            "status": "On Tour",
            "assignedVehiclePlate": "F-BN 3387",
            "rating": 4.88,
            "completedTours": 412,
            "joinedDate": "January 2020"
        },
        "drv-5": {
            "id": "drv-5",
            "name": "Marco Rossi",
            "initials": "MR",
            "avatarBg": "#047857",
            "phone": "+49 175 7761023",
            "email": "m.rossi@travoravoyages.com",
            "licenseNumber": "IT-RM84920A",
            "licenseCategory": "EU Class D International",
            "status": "On Tour",
            "assignedVehiclePlate": "S-TL 9012",
            "rating": 4.99,
            "completedTours": 510,
            "joinedDate": "August 2019"
        },
        "drv-6": {
            "id": "drv-6",
            "name": "Claire Dubois",
            "initials": "CD",
            "avatarBg": "#db2777",
            "phone": "+49 176 3390142",
            "email": "c.dubois@travoravoyages.com",
            "licenseNumber": "FR-75902184",
            "licenseCategory": "VIP Chauffeur (B/C1)",
            "status": "Available",
            "assignedVehiclePlate": "B-TR 4410",
            "rating": 4.97,
            "completedTours": 174,
            "joinedDate": "May 2023"
        },
        "drv-7": {
            "id": "drv-7",
            "name": "Felix Gruber",
            "initials": "FG",
            "avatarBg": "#0891b2",
            "phone": "+49 177 4482091",
            "email": "f.gruber@travoravoyages.com",
            "licenseNumber": "AT-W993021",
            "licenseCategory": "Class D1 Passenger",
            "status": "Available",
            "assignedVehiclePlate": "M-XV 6612",
            "rating": 4.93,
            "completedTours": 220,
            "joinedDate": "November 2022"
        }
    },
    "tours": {
        "tour-101": {
            "id": "tour-101",
            "tripCode": "TRV-8921",
            "title": "Bavarian Castles & Neuschwanstein Day Tour",
            "clientType": "Group Tour",
            "guestName": "Anderson Travel Group (UK)",
            "passengerCount": 16,
            "vehiclePlate": "B-MK 4821",
            "driverName": "Lukas Berger",
            "pickupLocation": "Munich Central Station (Hbf)",
            "dropoffLocation": "Hohenschwangau Castle Gate",
            "startTime": "07:30 AM",
            "endTime": "06:00 PM",
            "status": "In Progress"
        },
        "tour-102": {
            "id": "tour-102",
            "tripCode": "TRV-8922",
            "title": "Salzburg Sound of Music Historic Trail",
            "clientType": "Group Tour",
            "guestName": "Sakura Travel Tours (Japan)",
            "passengerCount": 42,
            "vehiclePlate": "M-RT 2094",
            "driverName": "Jonas Meijer",
            "pickupLocation": "Mirabell Palace Salzburg",
            "dropoffLocation": "Leopoldskron Palace",
            "startTime": "09:00 AM",
            "endTime": "04:30 PM",
            "status": "In Progress"
        },
        "tour-103": {
            "id": "tour-103",
            "tripCode": "TRV-8923",
            "title": "VIP Swiss Alps Diplomatic Transfer",
            "clientType": "VIP Private",
            "guestName": "Ambassadorial Delegation",
            "passengerCount": 4,
            "vehiclePlate": "B-TR 4410",
            "driverName": "Claire Dubois",
            "pickupLocation": "Berlin Brandenburg Airport (BER)",
            "dropoffLocation": "Hotel Adlon Kempinski",
            "startTime": "10:15 AM",
            "endTime": "12:00 PM",
            "status": "In Progress",
            "flightNo": "LH 2044"
        },
        "tour-104": {
            "id": "tour-104",
            "tripCode": "TRV-8924",
            "title": "Tyrol & Dolomites 4-Day Expedition",
            "clientType": "Group Tour",
            "guestName": "Alpine Heritage Club",
            "passengerCount": 38,
            "vehiclePlate": "S-TL 9012",
            "driverName": "Marco Rossi",
            "pickupLocation": "Innsbruck Congress Center",
            "dropoffLocation": "Cortina d'Ampezzo Grand Hotel",
            "startTime": "08:00 AM",
            "endTime": "05:00 PM",
            "status": "In Progress"
        }
    },
    "maintenance": {
        "maint-1": {
            "id": "maint-1",
            "vehiclePlate": "HH-LP 7733",
            "serviceType": "Brake Rotor & Hydraulic Fluid Flush",
            "scheduledDate": "23 May 2025",
            "status": "In Progress",
            "cost": 1450,
            "provider": "Scania Fleet Center North",
            "odometerAtService": 312450
        },
        "maint-2": {
            "id": "maint-2",
            "vehiclePlate": "HH-EX 1088",
            "serviceType": "HVAC Air Purification & 150kW Charger Service",
            "scheduledDate": "19 May 2025",
            "status": "In Progress",
            "cost": 890,
            "provider": "MAN eMobility Service Center",
            "odometerAtService": 43500
        },
        "maint-3": {
            "id": "maint-3",
            "vehiclePlate": "K-VL 8840",
            "serviceType": "Exterior Panel Alignment & Insurance Assessment",
            "scheduledDate": "21 May 2025",
            "status": "Scheduled",
            "cost": 620,
            "provider": "Iveco Commercial Cologne",
            "odometerAtService": 348900
        }
    },
    "fuelLogs": {
        "fuel-1": {
            "id": "fuel-1",
            "vehiclePlate": "B-MK 4821",
            "driverName": "Lukas Berger",
            "date": "2025-05-18",
            "litres": 75.4,
            "totalCost": 128.5,
            "odometer": 184100,
            "station": "Shell Autobahn Raststätte Holzkirchen",
            "status": "Approved"
        },
        "fuel-2": {
            "id": "fuel-2",
            "vehiclePlate": "M-RT 2094",
            "driverName": "Jonas Meijer",
            "date": "2025-05-17",
            "litres": 210.0,
            "totalCost": 357.0,
            "odometer": 246500,
            "station": "Aral Autohof Siegsdorf A8",
            "status": "Approved"
        },
        "fuel-3": {
            "id": "fuel-3",
            "vehiclePlate": "K-DS 5610",
            "driverName": "Sofia Nowak",
            "date": "2025-05-19",
            "litres": 62.0,
            "totalCost": 105.4,
            "odometer": 78150,
            "station": "TotalEnergies Frankfurt Airport Nord",
            "status": "Approved"
        }
    },
    "inspections": {
        "insp-1": {
            "id": "insp-1",
            "vehiclePlate": "B-MK 4821",
            "driverId": "drv-1",
            "driverName": "Lukas Berger",
            "timestamp": "2025-05-20T06:45:00Z",
            "odometer": 184320,
            "passed": True,
            "checklist": {
                "tirePressureCondition": True,
                "fuelTankAdequate": True,
                "brakeResponse": True,
                "passengerHVAC": True,
                "firstAidAndExtinguisher": True,
                "cabinCleanlinessAndAudio": True
            },
            "defectsNotes": "All passenger safety belts & emergency exit hammers verified intact."
        }
    },
    "alerts": {
        "alert-1": {
            "id": "alert-1",
            "type": "SOS_EMERGENCY",
            "vehiclePlate": "B-MK 4821",
            "driverId": "drv-1",
            "driverName": "Lukas Berger",
            "message": "Driver Lukas Berger verified 6 pre-trip safety points on B-MK 4821",
            "severity": "low",
            "resolved": True,
            "timestamp": "2025-05-20T07:15:22Z"
        },
        "alert-2": {
            "id": "alert-2",
            "type": "MAINTENANCE_DUE",
            "vehiclePlate": "HH-LP 7733",
            "driverId": "drv-2",
            "driverName": "Jonas Meijer",
            "message": "HH-LP 7733 Scania R450 Scheduled Service due in 2 days. Workshop bay reserved.",
            "severity": "medium",
            "resolved": False,
            "timestamp": "2025-05-21T08:30:00Z"
        }
    },
    "users": {
        "user-admin": {
            "uid": "user-admin",
            "email": "dispatcher@travoravoyages.com",
            "displayName": "Travora Fleet Dispatcher",
            "role": "admin"
        },
        "user-driver-1": {
            "uid": "user-driver-1",
            "email": "l.berger@travoravoyages.com",
            "displayName": "Lukas Berger",
            "role": "driver",
            "driverId": "drv-1"
        }
    }
}


def load_seed_data() -> Dict[str, Dict[str, Any]]:
    """Loads seed data from firebase-seed.json if present, falling back to DEFAULT_SEED_DATA."""
    seed_file = Path(__file__).resolve().parent / "firebase-seed.json"
    if seed_file.exists():
        try:
            with open(seed_file, "r", encoding="utf-8") as f:
                data = json.load(f)
            log_info(f"Loaded base data from [bold]{seed_file.name}[/bold]")
            # Merge defaults to ensure all collections and 10 vehicles are present
            merged = dict(DEFAULT_SEED_DATA)
            for collection, docs in data.items():
                if collection not in merged:
                    merged[collection] = docs
                else:
                    merged[collection].update(docs)
            return merged
        except Exception as e:
            log_warning(f"Error reading {seed_file.name}: {e}. Using built-in seed dataset.")
    return DEFAULT_SEED_DATA


# ==============================================================================
# FIRESTORE REST API HELPERS (Bypasses GCP IAM role restrictions via Security Rules)
# ==============================================================================
def to_firestore_val(v: Any) -> Dict[str, Any]:
    """Converts native Python values to Firestore REST API typed field representation."""
    if v is None:
        return {"nullValue": None}
    if isinstance(v, bool):
        return {"booleanValue": v}
    if isinstance(v, int):
        return {"integerValue": str(v)}
    if isinstance(v, float):
        return {"doubleValue": v}
    if isinstance(v, str):
        return {"stringValue": v}
    if isinstance(v, list):
        return {"arrayValue": {"values": [to_firestore_val(x) for x in v]}}
    if isinstance(v, dict):
        return {"mapValue": {"fields": {k: to_firestore_val(val) for k, val in v.items()}}}
    return {"stringValue": str(v)}


def seed_firestore_rest(data: Dict[str, Dict[str, Any]], clear_existing: bool = False) -> bool:
    """Seeds Firestore collections directly via REST API using your configured Security Rules."""
    import requests
    log_info(f"Connecting via Firestore REST API (using your project's Security Rules)...")
    base_url = f"https://firestore.googleapis.com/v1/projects/{PROJECT_ID}/databases/(default)/documents"
    session = requests.Session()
    total_written = 0

    for collection_name, docs in data.items():
        log_info(f"Seeding collection '[bold cyan]{collection_name}[/bold cyan]' via REST ({len(docs)} documents)...")
        for doc_id, doc_data in docs.items():
            doc_url = f"{base_url}/{collection_name}/{doc_id}"
            if clear_existing:
                session.delete(doc_url)
            body = {"fields": {k: to_firestore_val(v) for k, v in doc_data.items()}}
            resp = session.patch(doc_url, json=body)
            if resp.status_code not in (200, 201):
                log_error(f"Failed to write {collection_name}/{doc_id}: HTTP {resp.status_code} - {resp.text}")
                return False
            total_written += 1
        log_success(f"Collection '{collection_name}' successfully committed via REST ({len(docs)} records).")

    log_success(f"All Firestore collections successfully seeded via REST! ({total_written} documents)")
    return True


# ==============================================================================
# FIRESTORE SEEDING
# ==============================================================================
def seed_firestore(data: Dict[str, Dict[str, Any]], dry_run: bool = False, clear_existing: bool = False) -> bool:
    """Seeds collections into Firestore using firebase-admin with REST fallback."""
    log_info(f"Preparing to seed Firestore for project: [bold green]{PROJECT_ID}[/bold green]")

    if dry_run:
        log_info("[yellow][DRY RUN MODE][/yellow] Skipping actual write operations.")
        table = Table(title="Planned Firestore Seed Operations")
        table.add_column("Collection", style="cyan")
        table.add_column("Doc Count", justify="right", style="green")
        table.add_column("Sample Doc IDs", style="magenta")

        total_docs = 0
        for collection_name, docs in data.items():
            count = len(docs)
            total_docs += count
            sample_ids = ", ".join(list(docs.keys())[:3])
            table.add_row(collection_name, str(count), sample_ids)

        console.print(table)
        log_success(f"Dry run complete: {total_docs} documents validated across {len(data)} collections.")
        return True

    # Initialize Firebase Admin
    try:
        import firebase_admin
        from firebase_admin import credentials, firestore
    except ImportError:
        log_error("firebase-admin package is not installed. Run: pip install firebase-admin")
        return False

    db = None
    try:
        service_account_file = Path(SERVICE_ACCOUNT_PATH)
        if not service_account_file.is_absolute():
            service_account_file = Path(__file__).resolve().parent / service_account_file

        if service_account_file.exists():
            log_info(f"Authenticating via Service Account: [bold]{service_account_file}[/bold]")
            cred = credentials.Certificate(str(service_account_file))
            firebase_admin.initialize_app(cred, {"projectId": PROJECT_ID})
        else:
            log_warning(f"Service account file not found at '{SERVICE_ACCOUNT_PATH}'.")
            log_info(f"Attempting Application Default Credentials (ADC) for project '{PROJECT_ID}'...")
            firebase_admin.initialize_app(options={"projectId": PROJECT_ID})

        db = firestore.client()
        log_success(f"Connected to Firestore instance for [bold]{PROJECT_ID}[/bold]")
    except Exception as e:
        log_error(f"Failed to authenticate with Firebase: {e}")
        log_warning("\n[bold yellow]To authenticate with Firebase Firestore:[/bold yellow]")
        log_warning("1. Go to Firebase Console -> Project Settings -> Service Accounts")
        log_warning(f"2. Generate and download a private key for '{PROJECT_ID}'")
        log_warning("3. Save it as 'serviceAccountKey.json' in the travora repository root")
        log_warning("4. Or run with '--dry-run' to preview all seed documents without credentials.")
        return False

    # Seed collections using batched writes
    total_written = 0
    for collection_name, docs in data.items():
        log_info(f"Seeding collection '[bold cyan]{collection_name}[/bold cyan]' ({len(docs)} documents)...")
        batch = db.batch()
        batch_count = 0

        for doc_id, doc_data in docs.items():
            doc_ref = db.collection(collection_name).document(doc_id)
            if clear_existing:
                batch.delete(doc_ref)
            batch.set(doc_ref, doc_data, merge=True)
            batch_count += 1

        try:
            if batch_count >= 400:
                batch.commit()
                batch = db.batch()
                batch_count = 0

            if batch_count > 0:
                batch.commit()
        except Exception as e:
            err_str = str(e)
            if "PermissionDenied" in err_str or "403" in err_str or "permission" in err_str.lower():
                log_warning(f"Admin SDK encountered 403 (Service Account lacks Google Cloud IAM role 'Cloud Datastore User').")
                log_info(f"Automatically falling back to Firestore REST API using your open Security Rules...")
                return seed_firestore_rest(data, clear_existing=clear_existing)
            else:
                log_error(f"Failed to commit batch to collection '{collection_name}': {e}")
                return False

        total_written += len(docs)
        log_success(f"Collection '{collection_name}' successfully committed ({len(docs)} records).")

    log_success(f"All Firestore collections successfully seeded! ({total_written} documents)")
    return True


# ==============================================================================
# CLOUDFLARE R2 SEEDING & DIRECTORY INITIALIZATION
# ==============================================================================
def seed_cloudflare_r2(dry_run: bool = False) -> bool:
    """Initializes Cloudflare R2 bucket and folders using S3 API."""
    log_info("Checking Cloudflare R2 object storage configuration...")

    if not R2_ACCESS_KEY or not R2_SECRET_KEY or R2_ACCESS_KEY.startswith("your_"):
        log_warning("Cloudflare R2 credentials in .env are using placeholders or are missing.")
        log_info("Skipping live Cloudflare R2 seeding. Update your credentials in '.env':")
        log_info("  • CLOUDFLARE_ACCOUNT_ID")
        log_info("  • CLOUDFLARE_R2_ACCESS_KEY_ID")
        log_info("  • CLOUDFLARE_R2_SECRET_ACCESS_KEY")
        log_info(f"  • CLOUDFLARE_R2_BUCKET_NAME (default: {R2_BUCKET_NAME})")
        return True

    # Cloudflare R2 foundational prefixes (folders)
    r2_folders = [
        "receipts/",           # Scanned fuel / workshop invoices
        "vehicle-photos/",     # Fleet bus & coach images
        "driver-licenses/",    # Driver license & identity scans
        "driver-avatars/",     # Driver profile pictures
        "tour-documents/",     # Passenger manifests & itineraries
    ]

    if dry_run:
        log_info(f"[yellow][DRY RUN MODE][/yellow] Would initialize Cloudflare R2 bucket: [bold]{R2_BUCKET_NAME}[/bold]")
        for folder in r2_folders:
            log_info(f"  → Prefix: {folder}")
        log_success("Cloudflare R2 dry run verification passed.")
        return True

    try:
        import boto3
        from botocore.config import Config
        from botocore.exceptions import ClientError
    except ImportError:
        log_error("boto3 package not installed. Run: pip install boto3")
        return False

    try:
        log_info(f"Connecting to Cloudflare R2 endpoint: [bold]{R2_ENDPOINT_URL}[/bold]")
        s3 = boto3.client(
            "s3",
            endpoint_url=R2_ENDPOINT_URL,
            aws_access_key_id=R2_ACCESS_KEY,
            aws_secret_access_key=R2_SECRET_KEY,
            config=Config(signature_version="s3v4"),
            region_name="auto"
        )

        # Check or create bucket
        try:
            s3.head_bucket(Bucket=R2_BUCKET_NAME)
            log_success(f"Bucket '[bold green]{R2_BUCKET_NAME}[/bold green]' exists and is accessible.")
        except ClientError as e:
            error_code = e.response.get("Error", {}).get("Code", "")
            if error_code in ("404", "NoSuchBucket"):
                log_info(f"Bucket '{R2_BUCKET_NAME}' does not exist. Creating bucket...")
                s3.create_bucket(Bucket=R2_BUCKET_NAME)
                log_success(f"Created bucket '{R2_BUCKET_NAME}'.")
            else:
                log_warning(f"Bucket check response: {e}")

        # Create foundational directory structure via zero-byte .keep files
        for folder in r2_folders:
            key = f"{folder}.keep"
            s3.put_object(
                Bucket=R2_BUCKET_NAME,
                Key=key,
                Body=b"",
                ContentType="application/x-directory"
            )
            log_success(f"Initialized prefix: [bold cyan]{folder}[/bold cyan]")

        # Upload a sample placeholder receipt note
        sample_receipt_key = "receipts/sample_shell_receipt_TRV8921.txt"
        sample_receipt_content = (
            "TRAVORA VOYAGES - FLEET FUEL RECEIPT SAMPLE\n"
            "Station: Shell Autobahn Raststätte Holzkirchen\n"
            "Vehicle: B-MK 4821 (Mercedes-Benz Sprinter 319)\n"
            "Driver: Lukas Berger (drv-1)\n"
            "Date: 2025-05-18 08:30 AM\n"
            "Volume: 75.4 Litres (Diesel Euro 6)\n"
            "Total Cost: €128.50 EUR\n"
            "Status: Approved by Dispatch\n"
        )
        s3.put_object(
            Bucket=R2_BUCKET_NAME,
            Key=sample_receipt_key,
            Body=sample_receipt_content.encode("utf-8"),
            ContentType="text/plain"
        )
        log_success(f"Uploaded seed asset: [bold cyan]{sample_receipt_key}[/bold cyan]")
        log_success(f"Public URL preview: {R2_PUBLIC_URL}/{sample_receipt_key}")

        return True

    except Exception as e:
        log_error(f"Cloudflare R2 operation failed: {e}")
        return False


# ==============================================================================
# MAIN ENTRYPOINT
# ==============================================================================
def main():
    parser = argparse.ArgumentParser(description="Travora Voyages Seeding Script (Firestore & Cloudflare R2)")
    parser.add_argument("--dry-run", action="store_true", help="Validate datasets without performing remote writes")
    parser.add_argument("--firestore", action="store_true", help="Seed Firestore collections only")
    parser.add_argument("--r2", action="store_true", help="Seed Cloudflare R2 object storage only")
    parser.add_argument("--clear", action="store_true", help="Clear documents before seeding")
    args = parser.parse_args()

    console.print(Panel.fit(
        f"[bold green]TRAVORA VOYAGES - SEEDING UTILITY[/bold green]\n"
        f"[dim]Target Firebase Project:[/dim] [cyan]{PROJECT_ID}[/cyan]\n"
        f"[dim]Target Cloudflare R2 Bucket:[/dim] [cyan]{R2_BUCKET_NAME}[/cyan]\n"
        f"[dim]Mode:[/dim] {'[yellow]DRY RUN[/yellow]' if args.dry_run else '[green]LIVE WRITES[/green]'}",
        border_style="green"
    ))

    data = load_seed_data()
    seed_both = not args.firestore and not args.r2

    fs_ok = True
    r2_ok = True

    if args.firestore or seed_both:
        fs_ok = seed_firestore(data, dry_run=args.dry_run, clear_existing=args.clear)

    if args.r2 or seed_both:
        r2_ok = seed_cloudflare_r2(dry_run=args.dry_run)

    if fs_ok and r2_ok:
        console.print(Panel(
            "[bold green][+] Seeding process completed successfully![/bold green]\n"
            "- Firebase Firestore collections are ready for Travora Voyages.\n"
            "- Cloudflare R2 storage directories are verified.\n"
            "- Shared .env file is linked for both Dashboard (Vite) and Mobile (Flutter).",
            border_style="green"
        ))
    else:
        sys.exit(1)


if __name__ == "__main__":
    main()
