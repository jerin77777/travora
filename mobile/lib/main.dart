import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:http/http.dart' as http;

void main() {
  runApp(const TravoraDriverApp());
}

class TravoraDriverApp extends StatelessWidget {
  const TravoraDriverApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Travora Driver',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF047857),
          primary: const Color(0xFF047857),
          secondary: const Color(0xFF10B981),
          surface: const Color(0xFFF8FAFC),
        ),
        fontFamily: 'Roboto',
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF047857),
          foregroundColor: Colors.white,
          elevation: 0,
          centerTitle: false,
        ),
      ),
      home: const DriverHomeScreen(),
    );
  }
}

class DriverHomeScreen extends StatefulWidget {
  const DriverHomeScreen({super.key});

  @override
  State<DriverHomeScreen> createState() => _DriverHomeScreenState();
}

class _DriverHomeScreenState extends State<DriverHomeScreen> {
  int _currentIndex = 0;
  bool _isOnDuty = true;
  int _odometer = 184320;
  String _tourStatus = 'Assigned'; // Assigned -> Navigating -> Boarded -> Completed

  // Inspection Checklist
  final Map<String, bool> _inspectionItems = {
    'Tire Pressure & Tread Condition': true,
    'Fuel Tank (> 50% capacity)': true,
    'Brake Response & Fluid Level': true,
    'Passenger Air Conditioning / HVAC': true,
    'First Aid Kit & Fire Extinguisher': true,
    'Tourist Cabin Cleanliness & Audio Mic': true,
  };

  // Fuel & Expense items
  final List<Map<String, dynamic>> _fuelLogs = [
    {
      'date': 'Today, 08:30 AM',
      'litres': 75.4,
      'amount': '₹7,125.00',
      'station': 'Shell Highway Station',
      'status': 'Approved'
    },
    {
      'date': 'Yesterday, 06:15 PM',
      'litres': 58.2,
      'amount': '₹5,500.00',
      'station': 'TotalEnergies Plaza Süd',
      'status': 'Approved'
    }
  ];

  final MapController _mapController = MapController();

  // Mobile GPS Live Telemetry Transmitter State
  Timer? _telemetryTimer;
  bool _isGpsStreaming = true;
  int _pingsTransmitted = 0;
  double _currentProgress = 0.35;
  bool _progressForward = true;
  LatLng _currentGpsPos = const LatLng(47.9000, 11.3500);
  double _currentSpeed = 68.0;
  double _currentHeading = 195.0;
  String _telemetryStatus = 'Live GPS Ready';

  static const LatLng _pickupPoint = LatLng(48.1351, 11.5820);
  static const LatLng _dropoffPoint = LatLng(47.5576, 10.7498);
  static final List<LatLng> _routePoints = [
    _pickupPoint,
    const LatLng(48.0500, 11.5000),
    const LatLng(47.9000, 11.3500),
    const LatLng(47.7500, 11.1000),
    const LatLng(47.6000, 10.8500),
    _dropoffPoint,
  ];

  @override
  void initState() {
    super.initState();
    _startMobileGpsTransmission();
  }

  @override
  void dispose() {
    _telemetryTimer?.cancel();
    super.dispose();
  }

  double _calculateBearing(double startLat, double startLng, double destLat, double destLng) {
    final startLatRad = startLat * math.pi / 180.0;
    final startLngRad = startLng * math.pi / 180.0;
    final destLatRad = destLat * math.pi / 180.0;
    final destLngRad = destLng * math.pi / 180.0;

    final y = math.sin(destLngRad - startLngRad) * math.cos(destLatRad);
    final x = math.cos(startLatRad) * math.sin(destLatRad) -
        math.sin(startLatRad) * math.cos(destLatRad) * math.cos(destLngRad - startLngRad);

    return (math.atan2(y, x) * 180.0 / math.pi + 360.0) % 360.0;
  }

  void _startMobileGpsTransmission() {
    _telemetryTimer?.cancel();
    _telemetryTimer = Timer.periodic(const Duration(milliseconds: 2500), (timer) {
      if (!_isGpsStreaming) return;
      _advanceAndTransmitGps();
    });
  }

  Future<void> _advanceAndTransmitGps() async {
    if (_progressForward) {
      _currentProgress += 0.015;
      if (_currentProgress >= 0.95) _progressForward = false;
    } else {
      _currentProgress -= 0.015;
      if (_currentProgress <= 0.05) _progressForward = true;
    }

    final totalSegments = _routePoints.length - 1;
    final exactIndex = _currentProgress * totalSegments;
    final segIndex = exactIndex.floor().clamp(0, totalSegments - 1);
    final segFraction = exactIndex - segIndex;

    final p1 = _routePoints[segIndex];
    final p2 = _routePoints[segIndex + 1];

    final lat = p1.latitude + (p2.latitude - p1.latitude) * segFraction;
    final lng = p1.longitude + (p2.longitude - p1.longitude) * segFraction;
    final heading = _calculateBearing(p1.latitude, p1.longitude, p2.latitude, p2.longitude);
    final speed = (62.0 + math.sin(_currentProgress * 10) * 12.0).roundToDouble();

    if (mounted) {
      setState(() {
        _currentGpsPos = LatLng(lat, lng);
        _currentSpeed = speed;
        _currentHeading = heading.roundToDouble();
      });
    }

    List<String> candidateUrls = [];
    if (kIsWeb) {
      candidateUrls = ['/api/telemetry/ping', 'http://localhost:5173/api/telemetry/ping'];
    } else {
      candidateUrls = [
        'http://10.0.2.2:5173/api/telemetry/ping',
        'http://localhost:5173/api/telemetry/ping',
        'http://127.0.0.1:5173/api/telemetry/ping',
      ];
    }

    final payload = jsonEncode({
      'tripId': 'tour-101',
      'vehiclePlate': 'B-MK 4821',
      'driverName': 'Lukas Berger',
      'latitude': lat,
      'longitude': lng,
      'speed': speed.round(),
      'heading': heading.round(),
      'status': 'moving',
      'source': 'mobile',
      'batteryLevel': 94,
      'timestamp': DateTime.now().millisecondsSinceEpoch,
    });

    for (final url in candidateUrls) {
      try {
        final res = await http.post(
          Uri.parse(url),
          headers: {'Content-Type': 'application/json'},
          body: payload,
        ).timeout(const Duration(seconds: 2));

        if (res.statusCode == 200) {
          if (mounted) {
            setState(() {
              _pingsTransmitted++;
              _telemetryStatus = 'Transmitting live to MongoDB (0 Firebase writes)';
            });
          }
          break;
        }
      } catch (_) {}
    }
  }

  // FCM Cloud Messaging API (V1) Trip Notifications
  final List<Map<String, dynamic>> _fcmNotifications = [
    {
      'id': 'fcm-trv-8921',
      'title': '🚍 New Trip Assigned: TRV-8921',
      'body': 'Bavarian Castles & Neuschwanstein Day Tour\nPickup: Munich Central Station (Hbf) • 07:30 AM',
      'tripCode': 'TRV-8921',
      'tourTitle': 'Bavarian Castles & Neuschwanstein Day Tour',
      'pickup': 'Munich Central Station (Hbf)',
      'dropoff': 'Hohenschwangau Castle Gate',
      'time': '07:30 AM - 06:00 PM',
      'vehicle': 'B-MK 4821',
      'pax': 16,
      'isRead': false,
      'receivedAt': 'Just now',
      'fcmV1Api': 'projects/travora-voyages/messages:send'
    }
  ];

  void _showNotification(String message, {bool isError = false}) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: isError ? Colors.red.shade700 : const Color(0xFF047857),
        behavior: SnackBarBehavior.floating,
        duration: const Duration(seconds: 3),
      ),
    );
  }

  void _showFCMTripDialog(Map<String, dynamic> notif) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: const Color(0xFFECFDF5),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.notifications_active, color: Color(0xFF047857), size: 24),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('FCM API (V1) Dispatch', style: TextStyle(fontSize: 12, color: Colors.grey, fontWeight: FontWeight.bold)),
                  Text(notif['tripCode'] ?? 'New Trip', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                ],
              ),
            ),
          ],
        ),
        content: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: const Color(0xFFF1F5F9),
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: Colors.grey.shade300),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.cloud_done, color: Color(0xFF047857), size: 16),
                        const SizedBox(width: 6),
                        Text(
                          'Firebase Cloud Messaging V1 High-Priority',
                          style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.grey.shade700),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Text(
                      notif['tourTitle'] ?? '',
                      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Color(0xFF0F172A)),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 14),
              Row(
                children: [
                  const Icon(Icons.directions_bus, size: 16, color: Color(0xFF047857)),
                  const SizedBox(width: 8),
                  Text('Vehicle: ${notif['vehicle']} • ${notif['pax']} Passengers', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  const Icon(Icons.access_time, size: 16, color: Colors.grey),
                  const SizedBox(width: 8),
                  Text('Schedule: ${notif['time']}', style: const TextStyle(fontSize: 12)),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  const Icon(Icons.place, size: 16, color: Colors.red),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text('Pickup: ${notif['pickup']}', style: const TextStyle(fontSize: 12)),
                  ),
                ],
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () {
              Navigator.pop(ctx);
              setState(() => notif['isRead'] = true);
            },
            child: const Text('Dismiss', style: TextStyle(color: Colors.grey)),
          ),
          ElevatedButton.icon(
            onPressed: () {
              Navigator.pop(ctx);
              setState(() {
                notif['isRead'] = true;
                _currentIndex = 1; // Switch to OpenStreetMap Tab
              });
              _showNotification('Opening route on OpenStreetMap');
            },
            icon: const Icon(Icons.map, size: 18),
            label: const Text('Accept & Open OSM Map'),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF047857),
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
          ),
        ],
      ),
    );
  }

  void _showNotificationsSheet() {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Row(
                  children: [
                    Icon(Icons.cloud_queue, color: Color(0xFF047857)),
                    SizedBox(width: 8),
                    Text(
                      'FCM V1 Dispatches',
                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                    ),
                  ],
                ),
                TextButton(
                  onPressed: () {
                    // Simulate receiving another FCM V1 dispatch
                    final newNotif = {
                      'id': 'fcm-${DateTime.now().millisecondsSinceEpoch}',
                      'title': '🚍 New Trip Assigned: TRV-8930',
                      'body': 'Lake Tegernsee Panoramic Mountain Tour\nPickup: Munich Karlsplatz • 09:00 AM',
                      'tripCode': 'TRV-8930',
                      'tourTitle': 'Lake Tegernsee Panoramic Mountain Tour',
                      'pickup': 'Munich Karlsplatz',
                      'dropoff': 'Tegernsee Lakeside Resort',
                      'time': '09:00 AM - 05:00 PM',
                      'vehicle': 'B-MK 4821',
                      'pax': 14,
                      'isRead': false,
                      'receivedAt': 'Just now',
                      'fcmV1Api': 'projects/travora-voyages/messages:send'
                    };
                    setState(() => _fcmNotifications.insert(0, newNotif));
                    Navigator.pop(ctx);
                    _showFCMTripDialog(newNotif);
                  },
                  child: const Text('+ Test Incoming FCM'),
                ),
              ],
            ),
            const SizedBox(height: 12),
            if (_fcmNotifications.isEmpty)
              const Padding(
                padding: EdgeInsets.symmetric(vertical: 24),
                child: Center(child: Text('No active FCM trip notifications')),
              )
            else
              ..._fcmNotifications.map((n) => Card(
                elevation: 0,
                color: const Color(0xFFF8FAFC),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                  side: BorderSide(color: Colors.grey.shade200),
                ),
                child: ListTile(
                  leading: const CircleAvatar(
                    backgroundColor: Color(0xFFD1FAE5),
                    child: Icon(Icons.directions_bus, color: Color(0xFF047857), size: 20),
                  ),
                  title: Text(n['title'] ?? '', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  subtitle: Text('${n['pickup']} • ${n['receivedAt']}', style: const TextStyle(fontSize: 11)),
                  trailing: const Icon(Icons.chevron_right, size: 18),
                  onTap: () {
                    Navigator.pop(ctx);
                    _showFCMTripDialog(n);
                  },
                ),
              )),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final unreadCount = _fcmNotifications.where((n) => n['isRead'] == false).length;

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(
                color: Colors.white.withAlpha(50),
                borderRadius: BorderRadius.circular(8),
              ),
              child: const Icon(Icons.directions_bus, size: 20, color: Colors.white),
            ),
            const SizedBox(width: 10),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Travora Driver',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                ),
                Text(
                  'Mercedes Sprinter • B-MK 4821',
                  style: TextStyle(fontSize: 11, color: Colors.white.withAlpha(210)),
                ),
              ],
            ),
          ],
        ),
        actions: [
          // FCM V1 Trip Notifications Bell
          IconButton(
            icon: Badge(
              isLabelVisible: unreadCount > 0,
              label: Text('$unreadCount'),
              backgroundColor: Colors.redAccent,
              child: const Icon(Icons.notifications_outlined, color: Colors.white),
            ),
            tooltip: 'FCM (V1) Trip Notifications',
            onPressed: _showNotificationsSheet,
          ),
          // On Duty Toggle
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: ChoiceChip(
              label: Text(
                _isOnDuty ? 'ON DUTY' : 'OFF DUTY',
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.bold,
                  color: _isOnDuty ? Colors.white : Colors.grey.shade400,
                ),
              ),
              selected: _isOnDuty,
              selectedColor: const Color(0xFF10B981),
              backgroundColor: Colors.white.withAlpha(40),
              showCheckmark: false,
              side: BorderSide.none,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
              onSelected: (val) {
                setState(() => _isOnDuty = val);
                _showNotification(_isOnDuty ? 'You are now ON DUTY' : 'You are now OFF DUTY');
              },
            ),
          ),
        ],
      ),
      body: IndexedStack(
        index: _currentIndex,
        children: [
          _buildTripsTab(),
          _buildOpenStreetMapTab(),
          _buildInspectionTab(),
          _buildFuelExpensesTab(),
          _buildProfileTab(),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (idx) => setState(() => _currentIndex = idx),
        indicatorColor: const Color(0xFFD1FAE5),
        backgroundColor: Colors.white,
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.route_outlined),
            selectedIcon: Icon(Icons.route, color: Color(0xFF047857)),
            label: 'Tours',
          ),
          NavigationDestination(
            icon: Icon(Icons.map_outlined),
            selectedIcon: Icon(Icons.map, color: Color(0xFF047857)),
            label: 'OSM Map',
          ),
          NavigationDestination(
            icon: Icon(Icons.checklist_outlined),
            selectedIcon: Icon(Icons.checklist, color: Color(0xFF047857)),
            label: 'Checklist',
          ),
          NavigationDestination(
            icon: Icon(Icons.local_gas_station_outlined),
            selectedIcon: Icon(Icons.local_gas_station, color: Color(0xFF047857)),
            label: 'Expenses',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person, color: Color(0xFF047857)),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  // 1. Tours Manifest Tab
  Widget _buildTripsTab() {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Mobile Live GPS Transmitter Status Card
        Container(
          margin: const EdgeInsets.only(bottom: 16),
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: const Color(0xFF10B981).withValues(alpha: 0.4)),
            boxShadow: const [BoxShadow(color: Colors.black26, blurRadius: 8, offset: Offset(0, 3))],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      Container(
                        width: 10,
                        height: 10,
                        decoration: BoxDecoration(
                          color: _isGpsStreaming ? const Color(0xFF10B981) : Colors.amber,
                          shape: BoxShape.circle,
                          boxShadow: [
                            BoxShadow(
                              color: _isGpsStreaming ? const Color(0xFF10B981).withValues(alpha: 0.6) : Colors.amber.withValues(alpha: 0.6),
                              blurRadius: 6,
                            )
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      const Text(
                        'MOBILE GPS SOURCE ACTIVE',
                        style: TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold, letterSpacing: 0.5),
                      ),
                    ],
                  ),
                  Text(
                    'Pings: $_pingsTransmitted',
                    style: const TextStyle(color: Color(0xFF10B981), fontSize: 11, fontWeight: FontWeight.bold),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('COORDINATES', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 9, fontWeight: FontWeight.bold)),
                      Text(
                        '${_currentGpsPos.latitude.toStringAsFixed(4)}° N, ${_currentGpsPos.longitude.toStringAsFixed(4)}° E',
                        style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      const Text('SPEED & BEARING', style: TextStyle(color: Color(0xFF94A3B8), fontSize: 9, fontWeight: FontWeight.bold)),
                      Text(
                        '${_currentSpeed.toInt()} km/h • ${_currentHeading.toInt()}°',
                        style: const TextStyle(color: Color(0xFF34D399), fontSize: 12, fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: 0.06),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.shield_outlined, color: Color(0xFF10B981), size: 14),
                    const SizedBox(width: 6),
                    Expanded(
                      child: Text(
                        _telemetryStatus,
                        style: const TextStyle(color: Color(0xFF94A3B8), fontSize: 10),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    InkWell(
                      onTap: () {
                        setState(() {
                          _isGpsStreaming = !_isGpsStreaming;
                        });
                        _showNotification(_isGpsStreaming ? 'Resumed Mobile GPS transmission' : 'Paused Mobile GPS transmission');
                      },
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                        decoration: BoxDecoration(
                          color: _isGpsStreaming ? Colors.red.withValues(alpha: 0.2) : const Color(0xFF047857),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          _isGpsStreaming ? 'Pause' : 'Stream',
                          style: TextStyle(
                            color: _isGpsStreaming ? Colors.red.shade300 : Colors.white,
                            fontSize: 10,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),

        // Live Telemetry bar
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: Colors.grey.shade200),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  const Icon(Icons.speed, color: Color(0xFF047857), size: 22),
                  const SizedBox(width: 8),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('ODOMETER', style: TextStyle(fontSize: 10, color: Colors.grey.shade600, fontWeight: FontWeight.bold)),
                      Text('$_odometer km', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold)),
                    ],
                  ),
                ],
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: const Color(0xFFECFDF5),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: const Row(
                  children: [
                    Icon(Icons.location_on, color: Color(0xFF10B981), size: 14),
                    SizedBox(width: 4),
                    Text(
                      'GPS Active',
                      style: TextStyle(color: Color(0xFF047857), fontSize: 11, fontWeight: FontWeight.bold),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),

        // Active Tour Card
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: const Color(0xFFECFDF5),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: const Text(
                        'ACTIVE TOUR • TRV-8921',
                        style: TextStyle(
                          color: Color(0xFF047857),
                          fontWeight: FontWeight.bold,
                          fontSize: 11,
                        ),
                      ),
                    ),
                    const Text('16 Passengers', style: TextStyle(fontSize: 12, color: Colors.grey)),
                  ],
                ),
                const SizedBox(height: 12),
                const Text(
                  'Bavarian Castles & Neuschwanstein Day Tour',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 4),
                Text(
                  'Group: Anderson Travel Group (UK)',
                  style: TextStyle(fontSize: 12, color: Colors.grey.shade700),
                ),
                const Divider(height: 24),

                // Pickup & Dropoff
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.radio_button_checked, size: 16, color: Color(0xFF047857)),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Munich Central Station (Hbf)', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13)),
                          Text('Pickup scheduled at 07:30 AM', style: TextStyle(color: Colors.grey.shade600, fontSize: 11)),
                        ],
                      ),
                    ),
                  ],
                ),
                Padding(
                  padding: const EdgeInsets.only(left: 7),
                  child: Container(width: 2, height: 16, color: Colors.grey.shade300),
                ),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.location_on, size: 16, color: Colors.red),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Hohenschwangau Castle Gate', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13)),
                          Text('Estimated arrival 10:15 AM (124 km)', style: TextStyle(color: Colors.grey.shade600, fontSize: 11)),
                        ],
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 20),

                // Tour Stage Action Buttons
                if (_tourStatus == 'Assigned')
                  ElevatedButton.icon(
                    onPressed: () {
                      setState(() => _tourStatus = 'Navigating');
                      _showNotification('Navigation started towards Munich Central Station');
                    },
                    icon: const Icon(Icons.navigation),
                    label: const Text('Start Navigation to Pickup'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF047857),
                      foregroundColor: Colors.white,
                      minimumSize: const Size.fromHeight(46),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                    ),
                  )
                else if (_tourStatus == 'Navigating')
                  ElevatedButton.icon(
                    onPressed: () {
                      setState(() => _tourStatus = 'Boarded');
                      _showNotification('Confirmed: 16 passengers boarded vehicle');
                    },
                    icon: const Icon(Icons.check_circle_outline),
                    label: const Text('Confirm Passengers Boarded (16/16)'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF10B981),
                      foregroundColor: Colors.white,
                      minimumSize: const Size.fromHeight(46),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                    ),
                  )
                else if (_tourStatus == 'Boarded')
                  ElevatedButton.icon(
                    onPressed: () {
                      setState(() {
                        _tourStatus = 'Completed';
                        _odometer += 124;
                      });
                      _showNotification('Tour completed! +124 km logged to agency dashboard');
                    },
                    icon: const Icon(Icons.flag),
                    label: const Text('Complete Tour & Log Odometer'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.blue.shade700,
                      foregroundColor: Colors.white,
                      minimumSize: const Size.fromHeight(46),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                    ),
                  )
                else
                  OutlinedButton.icon(
                    onPressed: () {
                      setState(() => _tourStatus = 'Assigned');
                      _showNotification('Tour reset for demo');
                    },
                    icon: const Icon(Icons.refresh),
                    label: const Text('Reset Demo Tour'),
                    style: OutlinedButton.styleFrom(
                      minimumSize: const Size.fromHeight(46),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                    ),
                  ),
              ],
            ),
          ),
        ),

        const SizedBox(height: 16),

        // OpenStreetMap Live Route Preview Card
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 14, 16, 10),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Row(
                      children: [
                        Icon(Icons.map, size: 18, color: Color(0xFF047857)),
                        SizedBox(width: 8),
                        Text(
                          'OpenStreetMap Route Preview',
                          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                      ],
                    ),
                    TextButton.icon(
                      onPressed: () => setState(() => _currentIndex = 1),
                      icon: const Icon(Icons.fullscreen, size: 16),
                      label: const Text('Open OSM Map', style: TextStyle(fontSize: 12)),
                    ),
                  ],
                ),
              ),
              SizedBox(
                height: 180,
                child: ClipRRect(
                  borderRadius: const BorderRadius.vertical(bottom: Radius.circular(16)),
                  child: FlutterMap(
                    options: const MapOptions(
                      initialCenter: LatLng(47.88, 11.18),
                      initialZoom: 8.0,
                      interactionOptions: InteractionOptions(flags: InteractiveFlag.none),
                    ),
                    children: [
                      TileLayer(
                        urlTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                        userAgentPackageName: 'com.travora.mobile',
                      ),
                      PolylineLayer(
                        polylines: [
                          Polyline(
                            points: [
                              const LatLng(48.1351, 11.5820),
                              const LatLng(47.5576, 10.7498),
                            ],
                            color: const Color(0xFF047857),
                            strokeWidth: 3.5,
                          ),
                        ],
                      ),
                      const MarkerLayer(
                        markers: [
                          Marker(
                            point: LatLng(48.1351, 11.5820),
                            width: 32,
                            height: 32,
                            child: Icon(Icons.directions_bus, color: Color(0xFF047857), size: 28),
                          ),
                          Marker(
                            point: LatLng(47.5576, 10.7498),
                            width: 30,
                            height: 30,
                            child: Icon(Icons.location_on, color: Colors.red, size: 28),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),

        const SizedBox(height: 16),

        // Upcoming Tour Preview
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Row(
                  children: [
                    Icon(Icons.calendar_today, size: 16, color: Color(0xFF047857)),
                    SizedBox(width: 8),
                    Text('Tomorrow\'s Scheduled Tour', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  ],
                ),
                const SizedBox(height: 10),
                const Text('Salzburg Sound of Music Tour • TRV-8924', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                Text('Departure: 08:00 AM • 44 Guests • Coach MAN TGX', style: TextStyle(fontSize: 12, color: Colors.grey.shade600)),
              ],
            ),
          ),
        ),
      ],
    );
  }

  // Interactive OpenStreetMap Tab with Live GPS & Routing
  Widget _buildOpenStreetMapTab() {
    const pickup = LatLng(48.1351, 11.5820); // Munich Central Station
    const dropoff = LatLng(47.5576, 10.7498); // Hohenschwangau Castle Gate
    final routePoints = [
      pickup,
      const LatLng(48.0500, 11.5000),
      const LatLng(47.9000, 11.3500),
      const LatLng(47.7500, 11.1000),
      const LatLng(47.6000, 10.8500),
      dropoff,
    ];

    return Stack(
      children: [
        // OpenStreetMap Viewer
        FlutterMap(
          mapController: _mapController,
          options: const MapOptions(
            initialCenter: LatLng(47.88, 11.18),
            initialZoom: 9.0,
            minZoom: 4.0,
            maxZoom: 18.0,
          ),
          children: [
            TileLayer(
              urlTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
              userAgentPackageName: 'com.travora.mobile',
            ),
            PolylineLayer(
              polylines: [
                Polyline(
                  points: routePoints,
                  color: const Color(0xFF047857),
                  strokeWidth: 4.5,
                ),
              ],
            ),
            MarkerLayer(
              markers: [
                // Live Van Pin from Mobile GPS
                Marker(
                  point: _currentGpsPos,
                  width: 50,
                  height: 50,
                  child: Container(
                    decoration: BoxDecoration(
                      color: const Color(0xFF0F172A),
                      shape: BoxShape.circle,
                      border: Border.all(color: const Color(0xFF10B981), width: 2.5),
                      boxShadow: const [BoxShadow(color: Colors.black38, blurRadius: 6)],
                    ),
                    child: const Icon(Icons.directions_bus, color: Color(0xFF10B981), size: 24),
                  ),
                ),
                // Destination Pin (Hohenschwangau)
                Marker(
                  point: dropoff,
                  width: 44,
                  height: 44,
                  child: Container(
                    decoration: BoxDecoration(
                      color: Colors.red.shade700,
                      shape: BoxShape.circle,
                      border: Border.all(color: Colors.white, width: 2),
                      boxShadow: const [BoxShadow(color: Colors.black38, blurRadius: 6)],
                    ),
                    child: const Icon(Icons.flag, color: Colors.white, size: 22),
                  ),
                ),
              ],
            ),
          ],
        ),

        // Top Navigation HUD Overlay
        Positioned(
          top: 16,
          left: 16,
          right: 16,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: const Color(0xFF0F172A),
              borderRadius: BorderRadius.circular(14),
              boxShadow: const [BoxShadow(color: Colors.black38, blurRadius: 10, offset: Offset(0, 4))],
              border: Border.all(color: Colors.white12),
            ),
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: const Color(0xFF10B981),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Icon(Icons.navigation, color: Colors.white, size: 20),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        'In 800m, take A95 south towards Garmisch',
                        style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 13),
                      ),
                      SizedBox(height: 2),
                      Text(
                        'Bavarian Castles & Neuschwanstein (TRV-8921)',
                        style: TextStyle(color: Color(0xFF94A3B8), fontSize: 11),
                      ),
                    ],
                  ),
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  mainAxisSize: MainAxisSize.min,
                  children: const [
                    Text('124 km', style: TextStyle(color: Color(0xFF10B981), fontWeight: FontWeight.bold, fontSize: 13)),
                    Text('1 hr 45 min', style: TextStyle(color: Colors.white70, fontSize: 11)),
                  ],
                ),
              ],
            ),
          ),
        ),

        // Bottom Right Recenter & Attribution Overlay
        Positioned(
          bottom: 20,
          right: 16,
          child: FloatingActionButton.small(
            backgroundColor: const Color(0xFF047857),
            foregroundColor: Colors.white,
            onPressed: () {
              _mapController.move(pickup, 12.0);
              _showNotification('Centered on vehicle GPS');
            },
            child: const Icon(Icons.my_location),
          ),
        ),

        // OpenStreetMap Attribution Pill
        Positioned(
          bottom: 24,
          left: 16,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: Colors.black.withAlpha(160),
              borderRadius: BorderRadius.circular(12),
            ),
            child: const Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.public, color: Color(0xFF10B981), size: 12),
                SizedBox(width: 4),
                Text(
                  'OpenStreetMap contributors',
                  style: TextStyle(color: Colors.white70, fontSize: 10),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  // 2. Pre-Trip Inspection Checklist Tab
  Widget _buildInspectionTab() {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFFECFDF5),
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: const Color(0xFFA7F3D0)),
          ),
          child: Row(
            children: [
              const Icon(Icons.verified_user, color: Color(0xFF047857), size: 28),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Daily Safety Verification',
                      style: TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF047857), fontSize: 14),
                    ),
                    Text(
                      'Complete all 6 inspection checks before carrying passengers.',
                      style: TextStyle(color: Colors.green.shade900, fontSize: 12),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),

        ..._inspectionItems.entries.map((entry) {
          return Card(
            elevation: 0,
            color: Colors.white,
            margin: const EdgeInsets.only(bottom: 10),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: entry.value ? const Color(0xFFA7F3D0) : Colors.red.shade200),
            ),
            child: CheckboxListTile(
              title: Text(
                entry.key,
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: entry.value ? Colors.black87 : Colors.red.shade800,
                ),
              ),
              value: entry.value,
              activeColor: const Color(0xFF047857),
              onChanged: (bool? val) {
                setState(() => _inspectionItems[entry.key] = val ?? false);
                _showNotification('${entry.key}: ${val == true ? "PASSED" : "FLAGGED DEFECT"}');
              },
            ),
          );
        }),

        const SizedBox(height: 16),
        ElevatedButton.icon(
          onPressed: () {
            _showNotification('✓ Vehicle Inspection Report transmitted to Travora Dispatch Desk');
          },
          icon: const Icon(Icons.send),
          label: const Text('Submit Inspection to Dispatch'),
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF047857),
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(46),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
        ),
      ],
    );
  }

  // 3. Fuel & Expenses Tab
  Widget _buildFuelExpensesTab() {
    final litresController = TextEditingController(text: '70');
    final amountController = TextEditingController(text: '120.00');

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Row(
                  children: [
                    Icon(Icons.receipt_long, color: Color(0xFF047857)),
                    SizedBox(width: 8),
                    Text('Log Fuel / Toll Receipt', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                  ],
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: litresController,
                  keyboardType: TextInputType.number,
                  decoration: InputDecoration(
                    labelText: 'Litres Pumped (Diesel)',
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                    prefixIcon: const Icon(Icons.local_gas_station),
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: amountController,
                  keyboardType: TextInputType.number,
                  decoration: InputDecoration(
                    labelText: 'Total Cost (₹)',
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                    prefixIcon: const Icon(Icons.currency_rupee),
                  ),
                ),
                const SizedBox(height: 16),
                ElevatedButton.icon(
                  onPressed: () {
                    setState(() {
                      _fuelLogs.insert(0, {
                        'date': 'Just now',
                        'litres': double.tryParse(litresController.text) ?? 70.0,
                        'amount': '₹${amountController.text}',
                        'station': 'OMV Express Hub',
                        'status': 'Pending Approval'
                      });
                    });
                    _showNotification('Fuel receipt submitted to Travora Agency Dashboard');
                  },
                  icon: const Icon(Icons.cloud_upload),
                  label: const Text('Transmit Receipt to Agency'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF047857),
                    foregroundColor: Colors.white,
                    minimumSize: const Size.fromHeight(46),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  ),
                ),
              ],
            ),
          ),
        ),

        const SizedBox(height: 20),
        const Text('Recent Logged Expenses', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
        const SizedBox(height: 10),

        ..._fuelLogs.map((log) {
          return Card(
            elevation: 0,
            color: Colors.white,
            margin: const EdgeInsets.only(bottom: 10),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: Colors.grey.shade200),
            ),
            child: ListTile(
              leading: Container(
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(
                  color: const Color(0xFFECFDF5),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Icon(Icons.local_gas_station, color: Color(0xFF047857)),
              ),
              title: Text('${log['litres']} L • ${log['amount']}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              subtitle: Text('${log['station']} • ${log['date']}', style: TextStyle(fontSize: 11, color: Colors.grey.shade600)),
              trailing: Chip(
                label: Text(
                  log['status'],
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                    color: log['status'] == 'Approved' ? const Color(0xFF047857) : Colors.orange.shade800,
                  ),
                ),
                backgroundColor: log['status'] == 'Approved' ? const Color(0xFFECFDF5) : Colors.orange.shade50,
                side: BorderSide.none,
              ),
            ),
          );
        }),
      ],
    );
  }

  // 4. Driver Profile & SOS Tab
  Widget _buildProfileTab() {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Driver Identity Card
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade200),
          ),
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const CircleAvatar(
                      radius: 30,
                      backgroundColor: Color(0xFFD1FAE5),
                      child: Text('LB', style: TextStyle(color: Color(0xFF047857), fontWeight: FontWeight.bold, fontSize: 20)),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Lukas Berger', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 17)),
                          const Text('Master Coach & VIP Chauffeur', style: TextStyle(fontSize: 12, color: Colors.grey)),
                          const SizedBox(height: 4),
                          Row(
                            children: const [
                              Icon(Icons.star, color: Colors.amber, size: 16),
                              SizedBox(width: 4),
                              Text('4.96 Rating (342 Tours)', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const Divider(height: 24),
                _buildProfileRow('License Category', 'Class D (Coach) + DE'),
                _buildProfileRow('License Number', 'DE-B981042 (Valid 2029)'),
                _buildProfileRow('Agency Dispatch Phone', '+49 89 2010 400'),
                _buildProfileRow('Assigned Depot', 'Munich Central Station Hub'),
              ],
            ),
          ),
        ),

        const SizedBox(height: 20),

        // Emergency SOS Button
        ElevatedButton.icon(
          onPressed: () {
            _showNotification('🚨 EMERGENCY SOS SENT: Agency dispatch desk and authorities alerted!', isError: true);
          },
          icon: const Icon(Icons.emergency, color: Colors.white),
          label: const Text('EMERGENCY SOS / ALERT DISPATCH'),
          style: ElevatedButton.styleFrom(
            backgroundColor: Colors.red.shade700,
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(50),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
        ),

        const SizedBox(height: 12),

        // Agency Hotline
        OutlinedButton.icon(
          onPressed: () {
            _showNotification('Connecting to Travora Agency Dispatch Desk...');
          },
          icon: const Icon(Icons.phone_in_talk, color: Color(0xFF047857)),
          label: const Text('Call Agency Operations Desk (+49 89 2010 400)'),
          style: OutlinedButton.styleFrom(
            foregroundColor: const Color(0xFF047857),
            minimumSize: const Size.fromHeight(46),
            side: const BorderSide(color: Color(0xFF047857)),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
        ),
      ],
    );
  }

  Widget _buildProfileRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: TextStyle(color: Colors.grey.shade600, fontSize: 12)),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 12)),
        ],
      ),
    );
  }
}
