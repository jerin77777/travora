import type { TripTour, Driver, FuelLog, MaintenanceItem, TripFeedback, Vehicle } from '../types/fleet';

/**
 * Escapes and sanitizes a cell value for CSV formatting according to RFC 4180
 */
function sanitizeCell(value: unknown): string {
  if (value === null || value === undefined) {
    return '""';
  }
  const str = String(value);
  // If string contains quotes, commas, newlines, or carriage returns, wrap in quotes and escape quotes
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return `"${str}"`;
}

/**
 * Triggers browser download of a CSV file with proper UTF-8 BOM
 */
export function downloadCsvFile(csvContent: string, filename: string): void {
  // UTF-8 BOM (\uFEFF) ensures Excel and Numbers render accented characters, currencies, and umlauts properly
  const bom = '\uFEFF';
  const blob = new Blob([bom + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Helper to get a clean ISO date string for filenames
 */
export function getReportDateSuffix(): string {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

// ==============================================================================
// 1. TRIP REPORTS EXPORT
// ==============================================================================
export function exportTripReportsCsv(trips: TripTour[], filename?: string): void {
  const headers = [
    'Trip Code',
    'Tour / Service Title',
    'Client Type',
    'Primary Guest / Group',
    'Passenger Count',
    'Vehicle Plate',
    'Assigned Chauffeur',
    'Pickup Location',
    'Dropoff Destination',
    'Scheduled Start',
    'Scheduled End',
    'Trip Status',
    'Flight Number',
    'Customer Contact'
  ];

  const rows = trips.map(t => {
    const contactInfo = t.customers && t.customers.length > 0
      ? t.customers.map(c => `${c.name} (${c.phone})`).join('; ')
      : 'N/A';

    return [
      sanitizeCell(t.tripCode),
      sanitizeCell(t.title),
      sanitizeCell(t.clientType),
      sanitizeCell(t.guestName),
      sanitizeCell(t.passengerCount),
      sanitizeCell(t.vehiclePlate),
      sanitizeCell(t.driverName),
      sanitizeCell(t.pickupLocation),
      sanitizeCell(t.dropoffLocation),
      sanitizeCell(t.startTime),
      sanitizeCell(t.endTime),
      sanitizeCell(t.status),
      sanitizeCell(t.flightNo || 'N/A'),
      sanitizeCell(contactInfo)
    ].join(',');
  });

  const csv = [headers.map(h => `"${h}"`).join(','), ...rows].join('\r\n');
  const targetFilename = filename || `travora_trips_report_${getReportDateSuffix()}.csv`;
  downloadCsvFile(csv, targetFilename);
}

// ==============================================================================
// 2. DRIVER REPORTS EXPORT
// ==============================================================================
export function exportDriverReportsCsv(drivers: Driver[], trips: TripTour[], filename?: string): void {
  const headers = [
    'Driver ID',
    'Driver Name',
    'Operational Status',
    'License Number',
    'License Category',
    'Assigned Vehicle Plate',
    'Performance Rating (out of 5)',
    'Completed Tours',
    'Active Assigned Trips',
    'Phone Number',
    'Email Address',
    'Verified Documents Count',
    'Join Date'
  ];

  const rows = drivers.map(d => {
    const activeTripsCount = trips.filter(
      t => (t.driverName === d.name || (d.id && t.driverName.includes(d.name))) && t.status !== 'Completed'
    ).length;

    return [
      sanitizeCell(d.driverIdNumber || d.id),
      sanitizeCell(d.name),
      sanitizeCell(d.status),
      sanitizeCell(d.licenseNumber),
      sanitizeCell(d.licenseCategory),
      sanitizeCell(d.assignedVehiclePlate || 'Unassigned'),
      sanitizeCell(d.rating.toFixed(2)),
      sanitizeCell(d.completedTours),
      sanitizeCell(activeTripsCount),
      sanitizeCell(d.phone),
      sanitizeCell(d.email),
      sanitizeCell(d.documents ? d.documents.length : 0),
      sanitizeCell(d.joinedDate)
    ].join(',');
  });

  const csv = [headers.map(h => `"${h}"`).join(','), ...rows].join('\r\n');
  const targetFilename = filename || `travora_drivers_report_${getReportDateSuffix()}.csv`;
  downloadCsvFile(csv, targetFilename);
}

// ==============================================================================
// 3. FUEL REPORTS EXPORT
// ==============================================================================
export function exportFuelReportsCsv(
  fuelLogs: FuelLog[],
  vehicles: Vehicle[],
  currency: string = '₹',
  filename?: string
): void {
  const headers = [
    'Receipt / Log ID',
    'Date',
    'Vehicle Plate',
    'Vehicle Model',
    'Driver Name',
    'Fuel Station / Vendor',
    'Fuel Volume (Litres)',
    `Total Cost (${currency})`,
    'Odometer (km)',
    `Cost Per Litre (${currency}/L)`
  ];

  const vehicleMap = new Map(vehicles.map(v => [v.plate, `${v.make} ${v.model}`]));

  const rows = fuelLogs.map(f => {
    const model = vehicleMap.get(f.vehiclePlate) || 'Standard Fleet';
    const costPerLitre = f.litres > 0 ? (f.totalCost / f.litres).toFixed(2) : '0.00';

    return [
      sanitizeCell(f.id),
      sanitizeCell(f.date),
      sanitizeCell(f.vehiclePlate),
      sanitizeCell(model),
      sanitizeCell(f.driverName),
      sanitizeCell(f.station),
      sanitizeCell(f.litres.toFixed(1)),
      sanitizeCell(f.totalCost.toFixed(2)),
      sanitizeCell(f.odometer),
      sanitizeCell(costPerLitre)
    ].join(',');
  });

  const csv = [headers.map(h => `"${h}"`).join(','), ...rows].join('\r\n');
  const targetFilename = filename || `travora_fuel_report_${getReportDateSuffix()}.csv`;
  downloadCsvFile(csv, targetFilename);
}

// ==============================================================================
// 4. MAINTENANCE REPORTS EXPORT
// ==============================================================================
export function exportMaintenanceReportsCsv(
  maintenance: MaintenanceItem[],
  vehicles: Vehicle[],
  currency: string = '₹',
  filename?: string
): void {
  const headers = [
    'Work Order ID',
    'Vehicle Plate',
    'Vehicle Model',
    'Service Type & Details',
    'Certified Service Center / Workshop',
    'Scheduled Service Date',
    'Service Status',
    `Service Cost (${currency})`,
    'Odometer at Service (km)'
  ];

  const vehicleMap = new Map(vehicles.map(v => [v.plate, `${v.make} ${v.model}`]));

  const rows = maintenance.map(m => {
    const model = vehicleMap.get(m.vehiclePlate) || 'Standard Fleet';

    return [
      sanitizeCell(m.id),
      sanitizeCell(m.vehiclePlate),
      sanitizeCell(model),
      sanitizeCell(m.serviceType),
      sanitizeCell(m.provider),
      sanitizeCell(m.scheduledDate),
      sanitizeCell(m.status),
      sanitizeCell(m.cost.toFixed(2)),
      sanitizeCell(m.odometerAtService)
    ].join(',');
  });

  const csv = [headers.map(h => `"${h}"`).join(','), ...rows].join('\r\n');
  const targetFilename = filename || `travora_maintenance_report_${getReportDateSuffix()}.csv`;
  downloadCsvFile(csv, targetFilename);
}

// ==============================================================================
// 5. FEEDBACK REPORTS EXPORT
// ==============================================================================
export function exportFeedbackReportsCsv(feedbacks: TripFeedback[], filename?: string): void {
  const headers = [
    'Feedback ID',
    'Date Logged',
    'Trip Code',
    'Customer Name',
    'Customer Contact Phone',
    'Customer Email',
    'Chauffeur / Driver',
    'Assigned Vehicle',
    'Overall Rating (out of 5)',
    'Cleanliness Rating (out of 5)',
    'Punctuality Rating (out of 5)',
    'Driver Rating (out of 5)',
    'Feedback Category',
    'Sentiment Analysis',
    'Review Status',
    'Customer Feedback Comments'
  ];

  const rows = feedbacks.map(fb => {
    return [
      sanitizeCell(fb.id),
      sanitizeCell(fb.date),
      sanitizeCell(fb.tripCode),
      sanitizeCell(fb.customerName),
      sanitizeCell(fb.customerPhone || 'N/A'),
      sanitizeCell(fb.customerEmail || 'N/A'),
      sanitizeCell(fb.driverName),
      sanitizeCell(fb.vehiclePlate),
      sanitizeCell(fb.rating),
      sanitizeCell(fb.cleanlinessRating ?? fb.rating),
      sanitizeCell(fb.punctualityRating ?? fb.rating),
      sanitizeCell(fb.driverRating ?? fb.rating),
      sanitizeCell(fb.category),
      sanitizeCell(fb.sentiment),
      sanitizeCell(fb.status),
      sanitizeCell(fb.comment)
    ].join(',');
  });

  const csv = [headers.map(h => `"${h}"`).join(','), ...rows].join('\r\n');
  const targetFilename = filename || `travora_customer_feedback_report_${getReportDateSuffix()}.csv`;
  downloadCsvFile(csv, targetFilename);
}

// ==============================================================================
// 6. ALL-IN-ONE MASTER EXECUTIVE AUDIT EXPORT
// ==============================================================================
export function exportMasterFleetSummaryCsv(params: {
  trips: TripTour[];
  drivers: Driver[];
  fuelLogs: FuelLog[];
  maintenance: MaintenanceItem[];
  feedback: TripFeedback[];
  orgName: string;
  currency: string;
}): void {
  const { trips, drivers, fuelLogs, maintenance, feedback, orgName, currency } = params;
  const dateStr = getReportDateSuffix();

  const totalFuelCost = fuelLogs.reduce((acc, c) => acc + c.totalCost, 0);
  const totalFuelLitres = fuelLogs.reduce((acc, c) => acc + c.litres, 0);
  const totalMaintCost = maintenance.reduce((acc, c) => acc + c.cost, 0);
  const completedTrips = trips.filter(t => t.status === 'Completed').length;
  const totalPassengers = trips.reduce((acc, c) => acc + (c.passengerCount || 0), 0);
  const avgDriverRating = drivers.length > 0 
    ? (drivers.reduce((acc, c) => acc + c.rating, 0) / drivers.length).toFixed(2) 
    : '0.00';
  const avgFeedbackRating = feedback.length > 0 
    ? (feedback.reduce((acc, c) => acc + c.rating, 0) / feedback.length).toFixed(2) 
    : '0.00';

  const rows = [
    ['"TRAVORA FLEET EXECUTIVE AUDIT REPORT"', '""'],
    [`"Organization: ${orgName}"`, `""`],
    [`"Audit Generated: ${new Date().toLocaleString()}"`, `""`],
    ['""', '""'],
    ['"KEY METRIC"', '"VALUE"'],
    ['"Total Dispatched Trips"', sanitizeCell(trips.length)],
    ['"Completed Trips"', sanitizeCell(completedTrips)],
    ['"Total Passengers Carried"', sanitizeCell(totalPassengers)],
    ['"Active Drivers in Fleet"', sanitizeCell(drivers.length)],
    ['"Fleet Average Driver Rating"', sanitizeCell(`${avgDriverRating} / 5.0`)],
    [`"Total Fuel Spend (${currency})"`, sanitizeCell(totalFuelCost.toFixed(2))],
    ['"Total Fuel Dispensed (Litres)"', sanitizeCell(totalFuelLitres.toFixed(1))],
    [`"Total Maintenance Spend (${currency})"`, sanitizeCell(totalMaintCost.toFixed(2))],
    ['"Active Maintenance Work Orders"', sanitizeCell(maintenance.filter(m => m.status === 'In Progress').length)],
    ['"Customer Feedbacks Logged"', sanitizeCell(feedback.length)],
    ['"Customer Satisfaction (CSAT Rating)"', sanitizeCell(`${avgFeedbackRating} / 5.0`)],
    ['"Positive Feedback Sentiment Rate"', sanitizeCell(
      feedback.length > 0 
        ? `${Math.round((feedback.filter(f => f.sentiment === 'Positive').length / feedback.length) * 100)}%` 
        : '100%'
    )]
  ];

  const csv = rows.map(r => r.join(',')).join('\r\n');
  downloadCsvFile(csv, `travora_executive_master_report_${dateStr}.csv`);
}

