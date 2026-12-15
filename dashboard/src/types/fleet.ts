export type VehicleStatus = 'Active' | 'In service' | 'Unavailable' | 'On Tour';

export interface Organization {
  id: string;
  name: string;
  code: string;
  city: string;
  country: string;
  currency: string;
}

export interface CustomTypeItem {
  id: string;
  organizationId: string;
  category: 'vehicle_make' | 'vehicle_category' | 'client_type' | 'license_category' | 'fuel_type';
  value: string;
}

export interface VehicleDocument {
  id: string;
  type: 'rc' | 'insurance' | 'pollution_certificate' | 'fitness_certificate' | 'permit' | 'other';
  title: string;
  documentNumber?: string;
  expiryDate?: string;
  fileName: string;
  fileDataUrl: string; // Base64 data URL for instant preview & persistence
  fileSize?: number;
  uploadedAt: string;
  r2Url?: string; // Cloudflare R2 object URL
  r2Key?: string;
}

export interface Vehicle {
  id: string;
  organizationId?: string;
  plate: string;
  make: string;
  model: string;
  category: string;
  year: number;
  fuelType: 'Diesel' | 'Electric' | 'Hybrid' | 'Petrol' | string;
  status: VehicleStatus;
  assignedDriverId: string | null;
  assignedDriverName: string;
  odometer: number;
  nextService: string;
  seats: number;
  fuelLevel: number; // percentage
  currentLocation: string;
  currentTour?: string;
  healthScore: number;
  insuranceExpiry: string;
  notes?: string;
  documents?: VehicleDocument[];
  images?: string[]; // Up to 5 Cloudflare R2 image URLs
}

export interface DriverIdDocument {
  id: string;
  type: 'aadhar' | 'driving_license' | 'passport' | 'voter_id' | 'other';
  title: string;
  documentNumber?: string;
  fileName: string;
  fileDataUrl: string; // Base64 data URL for instant preview & persistence
  fileSize?: number;
  uploadedAt: string;
  r2Url?: string; // Cloudflare R2 object URL
  r2Key?: string;
}

export interface Driver {
  id: string;
  driverIdNumber?: string; // Custom Driver ID / Employee ID (e.g. DRV-8021)
  organizationId?: string;
  name: string;
  initials: string;
  avatarBg: string;
  profileImage?: string; // Base64 data URL or image URL
  phone: string;
  password?: string; // Driver login password (used with phone number)
  email: string;
  licenseNumber: string;
  licenseCategory: string;
  status: 'Available' | 'On Tour' | 'Off Duty' | 'On Leave';
  assignedVehiclePlate: string | null;
  rating: number;
  completedTours: number;
  joinedDate: string;
  fcmToken?: string;
  documents?: DriverIdDocument[];
}

export interface DriverNotification {
  id: string;
  driverId: string;
  driverName: string;
  tripId: string;
  tripCode: string;
  title: string;
  body: string;
  fcmV1Payload: Record<string, unknown>;
  createdAt: string;
  read: boolean;
}

export interface TripCustomer {
  name: string;
  phone: string;
}

export interface TripTour {
  id: string;
  organizationId?: string;
  tripCode: string;
  title: string;
  clientType: 'VIP Private' | 'Group Tour' | 'Airport Shuttle' | 'Corporate Escort' | string;
  guestName: string;
  passengerCount: number;
  vehiclePlate: string;
  driverName: string;
  pickupLocation: string;
  pickupLat?: number;
  pickupLng?: number;
  dropoffLocation: string;
  dropoffLat?: number;
  dropoffLng?: number;
  startTime: string;
  endTime: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Pending Driver';
  flightNo?: string;
  customers?: TripCustomer[];
}

export interface MaintenanceItem {
  id: string;
  organizationId?: string;
  vehiclePlate: string;
  serviceType: string;
  scheduledDate: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
  cost: number;
  provider: string;
  odometerAtService: number;
}

export interface FuelLog {
  id: string;
  organizationId?: string;
  vehiclePlate: string;
  driverName: string;
  date: string;
  litres: number;
  totalCost: number;
  odometer: number;
  station: string;
  status?: 'Pending Approval' | 'Approved' | 'Rejected' | string;
  billFileName?: string;
  billDataUrl?: string;
}

export interface TripFeedback {
  id: string;
  organizationId?: string;
  tripId?: string;
  tripCode: string;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  driverName: string;
  vehiclePlate: string;
  rating: number; // 1 to 5 overall
  cleanlinessRating?: number; // 1 to 5
  punctualityRating?: number; // 1 to 5
  driverRating?: number; // 1 to 5
  comment: string;
  category: 'Service Quality' | 'Driver Conduct' | 'Vehicle Cleanliness' | 'Punctuality' | 'Route Comfort';
  sentiment: 'Positive' | 'Neutral' | 'Critical';
  date: string;
  status: 'Reviewed' | 'Pending Review' | 'Action Taken';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password?: string;
  role: 'SUPER_ADMIN' | 'REGIONAL_ADMIN' | 'DISPATCH_ADMIN' | 'MAINTENANCE_ADMIN';
  organizationId?: string | 'ALL';
  organizationName?: string;
  status: 'Active' | 'Suspended';
  createdAt: string;
  lastLogin?: string;
  permissions: string[];
}
