import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;
import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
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
      title: 'Travora Driver App',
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
          backgroundColor: Colors.white,
          foregroundColor: Color(0xFF0F172A),
          surfaceTintColor: Colors.transparent,
          elevation: 0,
          centerTitle: false,
        ),
        cardTheme: CardThemeData(
          color: Colors.white,
          elevation: 0,
          surfaceTintColor: Colors.transparent,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFFE2E8F0)),
          ),
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: Colors.white,
          contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10),
            borderSide: const BorderSide(color: Color(0xFFCBD5E1)),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10),
            borderSide: const BorderSide(color: Color(0xFFCBD5E1)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10),
            borderSide: const BorderSide(color: Color(0xFF047857), width: 1.5),
          ),
        ),
      ),
      home: const DriverLoginScreen(),
    );
  }
}

class DriverAccount {
  final String id;
  final String name;
  final String initials;
  final String phone;
  final String password;
  final String licenseCategory;
  final String licenseNumber;
  final String vehiclePlate;
  final double rating;
  final int completedTours;

  const DriverAccount({
    required this.id,
    required this.name,
    required this.initials,
    required this.phone,
    required this.password,
    required this.licenseCategory,
    required this.licenseNumber,
    required this.vehiclePlate,
    required this.rating,
    required this.completedTours,
  });
}

const DriverAccount _defaultDriverAccount = DriverAccount(
  id: 'drv-1',
  name: 'Lukas Berger',
  initials: 'LB',
  phone: '+49 171 4920192',
  password: 'travora123',
  licenseCategory: 'Class D (Passenger Coach) + DE',
  licenseNumber: 'DE-B981042',
  vehiclePlate: 'B-MK 4821',
  rating: 4.96,
  completedTours: 342,
);

const List<DriverAccount> _fallbackDrivers = [
  _defaultDriverAccount,
  DriverAccount(
    id: 'drv-2',
    name: 'Jonas Meijer',
    initials: 'JM',
    phone: '+49 172 8839102',
    password: 'travora123',
    licenseCategory: 'Class D Commercial',
    licenseNumber: 'DE-M772911',
    vehiclePlate: 'M-RT 2094',
    rating: 4.91,
    completedTours: 285,
  ),
  DriverAccount(
    id: 'drv-3',
    name: 'Sofia Nowak',
    initials: 'SN',
    phone: '+49 173 1049281',
    password: 'travora123',
    licenseCategory: 'Class D1 (Minibus)',
    licenseNumber: 'DE-K551940',
    vehiclePlate: 'K-DS 5610',
    rating: 4.98,
    completedTours: 198,
  ),
];

String _normalizePhone(String phone) {
  return phone.replaceAll(RegExp(r'[\s\-()]'), '').trim();
}

class DriverLoginScreen extends StatefulWidget {
  const DriverLoginScreen({super.key});

  @override
  State<DriverLoginScreen> createState() => _DriverLoginScreenState();
}

class _DriverLoginScreenState extends State<DriverLoginScreen> {
  final TextEditingController _phoneController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();
  bool _obscurePassword = true;
  bool _keepSignedIn = true;
  bool _isLoading = false;
  String? _errorMessage;

  void _addLog(String message) {
    final ts = DateTime.now().toIso8601String().split('T').last.split('.').first;
    debugPrint('[DriverAuth] [$ts] $message');
  }

  @override
  void dispose() {
    _phoneController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  Future<List<DriverAccount>> _fetchFirestoreDrivers() async {
    try {
      final uri = Uri.parse(
        'https://firestore.googleapis.com/v1/projects/travora-voyages/databases/(default)/documents/drivers?pageSize=100',
      );
      _addLog('GET $uri');
      final response = await http.get(uri).timeout(const Duration(seconds: 4));
      _addLog('Firestore HTTP ${response.statusCode}');
      if (response.statusCode != 200) {
        _addLog('Firestore error body: ${response.body.substring(0, math.min(200, response.body.length))}');
        return const [];
      }

      final decoded = jsonDecode(response.body) as Map<String, dynamic>;
      final docs = decoded['documents'] as List<dynamic>? ?? const [];
      _addLog('Firestore returned ${docs.length} driver document(s)');
      final result = <DriverAccount>[];

      for (final rawDoc in docs) {
        final doc = rawDoc as Map<String, dynamic>;
        final fields = doc['fields'] as Map<String, dynamic>? ?? const {};
        String readStr(String key, [String fallback = '']) {
          final v = fields[key] as Map<String, dynamic>?;
          return (v?['stringValue'] as String?) ?? fallback;
        }

        double readDouble(String key, double fallback) {
          final v = fields[key] as Map<String, dynamic>?;
          if (v == null) return fallback;
          if (v['doubleValue'] != null) return (v['doubleValue'] as num).toDouble();
          if (v['integerValue'] != null) return double.tryParse('${v['integerValue']}') ?? fallback;
          return fallback;
        }

        int readInt(String key, int fallback) {
          final v = fields[key] as Map<String, dynamic>?;
          if (v == null) return fallback;
          if (v['integerValue'] != null) return int.tryParse('${v['integerValue']}') ?? fallback;
          return fallback;
        }

        final phone = readStr('phone');
        final password = readStr('password');
        final name = readStr('name', 'Travora Driver');
        _addLog('Doc "$name": phone="$phone", hasPassword=${password.isNotEmpty}');
        if (phone.isEmpty || password.isEmpty) continue;

        final parts = name.trim().split(RegExp(r'\s+'));
        final initials = parts.length >= 2
            ? '${parts[0][0]}${parts[1][0]}'.toUpperCase()
            : name.substring(0, math.min(2, name.length)).toUpperCase();

        result.add(
          DriverAccount(
            id: (doc['name'] as String? ?? '').split('/').last,
            name: name,
            initials: readStr('initials', initials),
            phone: phone,
            password: password,
            licenseCategory: readStr('licenseCategory', 'Commercial Driver'),
            licenseNumber: readStr('licenseNumber', 'N/A'),
            vehiclePlate: readStr('assignedVehiclePlate', 'Unassigned'),
            rating: readDouble('rating', 5.0),
            completedTours: readInt('completedTours', 0),
          ),
        );
      }
      return result;
    } catch (e) {
      _addLog('Firestore fetch exception: $e');
      return const [];
    }
  }

  Future<void> _handleLogin() async {
    final normalizedPhone = _normalizePhone(_phoneController.text);
    final password = _passwordController.text.trim();

    setState(() {
      _errorMessage = null;
    });

    if (normalizedPhone.isEmpty || password.isEmpty) {
      _addLog('Validation failed: empty phone or password');
      setState(() => _errorMessage = 'Please enter your phone number and password.');
      return;
    }

    _addLog('Login attempt for normalizedPhone="$normalizedPhone" (pwdLen=${password.length})');

    setState(() => _isLoading = true);

    final remoteDrivers = await _fetchFirestoreDrivers();
    final allDrivers = [...remoteDrivers, ..._fallbackDrivers];
    _addLog('Checking ${remoteDrivers.length} Firestore + ${_fallbackDrivers.length} fallback drivers');

    DriverAccount? matched;
    bool phoneMatchedButWrongPwd = false;
    for (final d in allDrivers) {
      final candidatePhone = _normalizePhone(d.phone);
      if (candidatePhone == normalizedPhone) {
        if (d.password == password) {
          matched = d;
          _addLog('Matched driver "${d.name}" (${d.id})');
          break;
        } else {
          phoneMatchedButWrongPwd = true;
          _addLog('Phone matched "${d.name}" (${d.id}) but password mismatch (expectedLen=${d.password.length})');
        }
      }
    }

    if (!mounted) return;

    if (matched == null) {
      _addLog(phoneMatchedButWrongPwd
          ? 'Login FAILED: phone matched, password did not match'
          : 'Login FAILED: no driver found with phone "$normalizedPhone"');
      setState(() {
        _isLoading = false;
        _errorMessage = phoneMatchedButWrongPwd
            ? 'Incorrect password for this phone number.'
            : 'No driver account found for "$normalizedPhone".';
      });
      return;
    }

    setState(() => _isLoading = false);
    Navigator.of(context).pushReplacement(
      MaterialPageRoute(builder: (_) => DriverHomeScreen(driver: matched!)),
    );
  }

  Widget _buildLoginFormColumn({required bool showHeroBanner}) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        if (showHeroBanner)
          SizedBox(
            height: 180,
            width: double.infinity,
            child: Stack(
              fit: StackFit.expand,
              children: [
                Image.asset('assets/login-hero.jpg', fit: BoxFit.cover),
                Container(
                  decoration: const BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.bottomCenter,
                      end: Alignment.topCenter,
                      colors: [Color(0xE6020617), Color(0x40020617), Colors.transparent],
                    ),
                  ),
                ),
                Positioned(
                  left: 20,
                  right: 20,
                  bottom: 18,
                  child: Row(
                    children: [
                      ClipRRect(
                        borderRadius: BorderRadius.circular(10),
                        child: Image.asset('assets/logo-icon.png', width: 40, height: 40, fit: BoxFit.cover),
                      ),
                      const SizedBox(width: 12),
                      const Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              'Travora Driver App',
                              style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold),
                            ),
                            Text(
                              'Real-time tours, routes & dispatch sync.',
                              style: TextStyle(color: Color(0xFFE2E8F0), fontSize: 12),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          )
        else
          const SizedBox(height: 24),

        Expanded(
          child: Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 380),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (!showHeroBanner) ...[
                      Center(
                        child: ClipRRect(
                          borderRadius: BorderRadius.circular(14),
                          child: Image.asset('assets/logo-icon.png', width: 52, height: 52, fit: BoxFit.cover),
                        ),
                      ),
                      const SizedBox(height: 16),
                      const Text(
                        'Travora Driver App',
                        textAlign: TextAlign.center,
                        style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: Color(0xFF047857)),
                      ),
                      const SizedBox(height: 6),
                    ],
                    const Text(
                      'Welcome back',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 28,
                        fontWeight: FontWeight.bold,
                        letterSpacing: -0.5,
                        color: Color(0xFF0F172A),
                      ),
                    ),
                    const SizedBox(height: 8),
                    const Text(
                      'Sign in with your phone number and password to view your tours.',
                      textAlign: TextAlign.center,
                      style: TextStyle(fontSize: 13.5, color: Color(0xFF64748B)),
                    ),
                    const SizedBox(height: 28),
                    const Text(
                      'Phone number',
                      style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF334155)),
                    ),
                    const SizedBox(height: 6),
                    TextField(
                      controller: _phoneController,
                      keyboardType: TextInputType.phone,
                      decoration: const InputDecoration(
                        hintText: '+49 171 4920192',
                        prefixIcon: Icon(Icons.phone_outlined, size: 19, color: Color(0xFF94A3B8)),
                      ),
                    ),
                    const SizedBox(height: 16),
                    const Text(
                      'Password',
                      style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF334155)),
                    ),
                    const SizedBox(height: 6),
                    TextField(
                      controller: _passwordController,
                      obscureText: _obscurePassword,
                      onSubmitted: (_) => _handleLogin(),
                      decoration: InputDecoration(
                        hintText: 'Enter your password',
                        prefixIcon: const Icon(Icons.lock_outline, size: 19, color: Color(0xFF94A3B8)),
                        suffixIcon: IconButton(
                          icon: Icon(
                            _obscurePassword ? Icons.visibility_outlined : Icons.visibility_off_outlined,
                            size: 19,
                            color: const Color(0xFF94A3B8),
                          ),
                          onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                        ),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Wrap(
                      alignment: WrapAlignment.spaceBetween,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        InkWell(
                          onTap: () => setState(() => _keepSignedIn = !_keepSignedIn),
                          borderRadius: BorderRadius.circular(6),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              SizedBox(
                                width: 20,
                                height: 20,
                                child: Checkbox(
                                  value: _keepSignedIn,
                                  activeColor: const Color(0xFF047857),
                                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                                  onChanged: (v) => setState(() => _keepSignedIn = v ?? true),
                                ),
                              ),
                              const SizedBox(width: 8),
                              const Text(
                                'Keep me signed in',
                                style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w500, color: Color(0xFF334155)),
                              ),
                            ],
                          ),
                        ),
                        TextButton(
                          onPressed: () {
                            setState(() {
                              _errorMessage = 'Please contact your fleet dispatcher to reset your password.';
                            });
                          },
                          style: TextButton.styleFrom(
                            padding: EdgeInsets.zero,
                            minimumSize: Size.zero,
                            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                          ),
                          child: const Text(
                            'Forgot password?',
                            style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600, color: Color(0xFF475569)),
                          ),
                        ),
                      ],
                    ),
                    if (_errorMessage != null) ...[
                      const SizedBox(height: 14),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFEF2F2),
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(color: const Color(0xFFFECACA)),
                        ),
                        child: Text(
                          _errorMessage!,
                          style: const TextStyle(color: Color(0xFFB91C1C), fontSize: 12.5, fontWeight: FontWeight.w500),
                        ),
                      ),
                    ],
                    const SizedBox(height: 22),
                    ElevatedButton(
                      onPressed: _isLoading ? null : _handleLogin,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF047857),
                        foregroundColor: Colors.white,
                        elevation: 0,
                        minimumSize: const Size.fromHeight(48),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                      ),
                      child: _isLoading
                          ? const SizedBox(
                              height: 20,
                              width: 20,
                              child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                            )
                          : const Text('Sign In', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w600)),
                    ),
                    const SizedBox(height: 20),
                    const Text(
                      'Need an account? Contact your fleet administrator',
                      textAlign: TextAlign.center,
                      style: TextStyle(fontSize: 12, color: Color(0xFF64748B)),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),

        const Padding(
          padding: EdgeInsets.only(bottom: 16),
          child: Text(
            '© 2026 Travora Fleet Intelligence',
            style: TextStyle(fontSize: 11, color: Color(0xFF94A3B8)),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: LayoutBuilder(
        builder: (context, constraints) {
          final isWide = constraints.maxWidth >= 860;
          if (!isWide) {
            return SafeArea(child: _buildLoginFormColumn(showHeroBanner: true));
          }
          return Row(
            children: [
              Expanded(child: _buildLoginFormColumn(showHeroBanner: false)),
              Expanded(
                child: Stack(
                  fit: StackFit.expand,
                  children: [
                    Image.asset('assets/login-hero.jpg', fit: BoxFit.cover),
                    Container(
                      decoration: const BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.bottomCenter,
                          end: Alignment.topCenter,
                          colors: [Color(0xE6020617), Color(0x40020617), Colors.transparent],
                        ),
                      ),
                    ),
                    const Positioned(
                      left: 40,
                      right: 40,
                      bottom: 40,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            'Every vehicle, trip, and cost — one dashboard.',
                            style: TextStyle(
                              color: Colors.white,
                              fontSize: 24,
                              fontWeight: FontWeight.bold,
                              height: 1.25,
                            ),
                          ),
                          SizedBox(height: 8),
                          Text(
                            'Travora keeps your fleet operations, maintenance, and spend in sync in real time.',
                            style: TextStyle(color: Color(0xE6E2E8F0), fontSize: 14, height: 1.5),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}

class DriverHomeScreen extends StatefulWidget {
  final DriverAccount driver;

  const DriverHomeScreen({super.key, this.driver = _defaultDriverAccount});

  @override
  State<DriverHomeScreen> createState() => _DriverHomeScreenState();
}

class _DriverHomeScreenState extends State<DriverHomeScreen> {
  int _currentIndex = 0;
  int _odometer = 184320;
  String _tourStatus = 'Assigned'; // Assigned -> Navigating -> Boarded -> Completed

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
      'vehiclePlate': widget.driver.vehiclePlate,
      'driverName': widget.driver.name,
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

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        bottom: const PreferredSize(
          preferredSize: Size.fromHeight(1),
          child: Divider(height: 1, thickness: 1, color: Color(0xFFE2E8F0)),
        ),
        title: Row(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset(
                'assets/logo-icon.png',
                width: 34,
                height: 34,
                fit: BoxFit.cover,
              ),
            ),
            const SizedBox(width: 12),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Travora Driver App',
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFF0F172A),
                  ),
                ),
                Text(
                  '${widget.driver.name} • ${widget.driver.vehiclePlate}',
                  style: const TextStyle(fontSize: 11.5, color: Color(0xFF64748B)),
                ),
              ],
            ),
          ],
        ),
      ),
      body: IndexedStack(
        index: _currentIndex,
        children: [
          _buildTripsTab(),
          _buildOpenStreetMapTab(),
          _buildFuelExpensesTab(),
          _buildProfileTab(),
        ],
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          border: Border(top: BorderSide(color: Color(0xFFE2E8F0))),
        ),
        child: NavigationBar(
          selectedIndex: _currentIndex,
          onDestinationSelected: (idx) => setState(() => _currentIndex = idx),
          indicatorColor: const Color(0xFFECFDF5),
          backgroundColor: Colors.white,
          destinations: const [
            NavigationDestination(
              icon: Icon(Icons.route_outlined, color: Color(0xFF64748B)),
              selectedIcon: Icon(Icons.route, color: Color(0xFF047857)),
              label: 'Tours',
            ),
            NavigationDestination(
              icon: Icon(Icons.map_outlined, color: Color(0xFF64748B)),
              selectedIcon: Icon(Icons.map, color: Color(0xFF047857)),
              label: 'OSM Map',
            ),
            NavigationDestination(
              icon: Icon(Icons.local_gas_station_outlined, color: Color(0xFF64748B)),
              selectedIcon: Icon(Icons.local_gas_station, color: Color(0xFF047857)),
              label: 'Expenses',
            ),
            NavigationDestination(
              icon: Icon(Icons.person_outline, color: Color(0xFF64748B)),
              selectedIcon: Icon(Icons.person, color: Color(0xFF047857)),
              label: 'Profile',
            ),
          ],
        ),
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

  // 2. Fuel & Expenses Tab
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
                    CircleAvatar(
                      radius: 30,
                      backgroundColor: const Color(0xFFD1FAE5),
                      child: Text(widget.driver.initials, style: const TextStyle(color: Color(0xFF047857), fontWeight: FontWeight.bold, fontSize: 20)),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(widget.driver.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 17)),
                          const Text('Master Coach & VIP Chauffeur', style: TextStyle(fontSize: 12, color: Colors.grey)),
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              const Icon(Icons.star, color: Colors.amber, size: 16),
                              const SizedBox(width: 4),
                              Text('${widget.driver.rating.toStringAsFixed(2)} Rating (${widget.driver.completedTours} Tours)', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const Divider(height: 24),
                _buildProfileRow('Phone (Login)', widget.driver.phone),
                _buildProfileRow('License Category', widget.driver.licenseCategory),
                _buildProfileRow('License Number', widget.driver.licenseNumber),
                _buildProfileRow('Assigned Vehicle', widget.driver.vehiclePlate),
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

        const SizedBox(height: 12),

        // Sign Out Button
        OutlinedButton.icon(
          onPressed: () {
            Navigator.of(context).pushReplacement(
              MaterialPageRoute(builder: (_) => const DriverLoginScreen()),
            );
          },
          icon: const Icon(Icons.logout, color: Colors.red),
          label: const Text('Sign Out'),
          style: OutlinedButton.styleFrom(
            foregroundColor: Colors.red.shade700,
            minimumSize: const Size.fromHeight(46),
            side: BorderSide(color: Colors.red.shade300),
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
