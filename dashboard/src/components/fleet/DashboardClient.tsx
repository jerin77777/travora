'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  INITIAL_VEHICLES,
  INITIAL_DRIVERS,
  INITIAL_TOURS,
  INITIAL_MAINTENANCE,
  INITIAL_FUEL_LOGS,
  INITIAL_ORGANIZATIONS,
  INITIAL_CUSTOM_TYPES,
  INITIAL_FEEDBACK,
} from '@/data/mockData';
import type {
  Vehicle,
  VehicleStatus,
  Driver,
  TripTour,
  TripCustomer,
  Organization,
  CustomTypeItem,
  TripFeedback,
  AdminUser,
} from '@/types/fleet';
import { Sidebar } from '@/components/fleet/Sidebar';
import { DashboardLogin, type AuthenticatedDashboardUser } from '@/components/fleet/DashboardLogin';
import { Header } from '@/components/fleet/Header';
import { VehiclesTable } from '@/components/fleet/VehiclesTable';
import { OverviewView } from '@/components/fleet/OverviewView';
import { DriversView } from '@/components/fleet/DriversView';
import { TripsView } from '@/components/fleet/TripsView';
import { CustomersView } from '@/components/fleet/CustomersView';
import { FuelCostsView } from '@/components/fleet/FuelCostsView';
import { ReportsView } from '@/components/fleet/ReportsView';
import { AddVehicleModal } from '@/components/fleet/AddVehicleModal';
import { AddDriverModal } from '@/components/fleet/AddDriverModal';
import { AddTripModal } from '@/components/fleet/AddTripModal';
import { EditVehicleModal } from '@/components/fleet/EditVehicleModal';
import { EditDriverModal } from '@/components/fleet/EditDriverModal';
import { EditTripModal } from '@/components/fleet/EditTripModal';
import { VehicleDetailModal } from '@/components/fleet/VehicleDetailModal';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Bell01, CheckCircle, XClose } from '@untitledui/icons';
import {
  subscribeVehicles,
  subscribeDrivers,
  subscribeTours,
  subscribeMaintenance,
  subscribeFuelLogs,
  subscribeFeedback,
  subscribeOrganizations,
  subscribeCustomTypes,
  addVehicleToFirestore,
  updateVehicleInFirestore,
  deleteVehicleFromFirestore,
  addDriverToFirestore,
  updateDriverInFirestore,
  deleteDriverFromFirestore,
  addTourToFirestore,
  updateTourInFirestore,
  deleteTourFromFirestore,
  updateFuelLogInFirestore,
  addFeedbackToFirestore,
  sendDriverFCMv1TripNotification,
  addCustomTypeToFirestore,
  subscribeAdminUsers,
} from '@/services/firebase';

export function DashboardClient() {
  const [currentTab, setCurrentTab] = useState<string>('vehicles');
  const [organizations, setOrganizations] = useState<Organization[]>(INITIAL_ORGANIZATIONS);
  const [currentOrgId, setCurrentOrgId] = useState<string>('org-travora-munich');

  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [tours, setTours] = useState<TripTour[]>(INITIAL_TOURS);
  const [maintenance, setMaintenance] = useState(INITIAL_MAINTENANCE);
  const [fuelLogs, setFuelLogs] = useState(INITIAL_FUEL_LOGS);
  const [feedback, setFeedback] = useState<TripFeedback[]>(INITIAL_FEEDBACK);
  const [customTypes, setCustomTypes] = useState<CustomTypeItem[]>(INITIAL_CUSTOM_TYPES);
  const [isFirebaseLive, setIsFirebaseLive] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('This month');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddDriverModalOpen, setIsAddDriverModalOpen] = useState(false);
  const [isAddTourModalOpen, setIsAddTourModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);
  const [editingTour, setEditingTour] = useState<TripTour | null>(null);
  const [toastMessage, setToastMessage] = useState<{ title: string; detail: string } | null>(null);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthenticatedDashboardUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const superAdminEmail = process.env.NEXT_PUBLIC_SUPERADMIN_EMAIL || 'superadmin@travora.com';
  const superAdminPassword = process.env.NEXT_PUBLIC_SUPERADMIN_PASSWORD || 'Tr@v0ra#Sup3rAdm!n_2026$X9';

  // Hydrate persisted auth, org & feedback on client mount
  useEffect(() => {
    try {
      const cachedAuth = sessionStorage.getItem('travora_dashboard_auth');
      if (cachedAuth) {
        const parsed = JSON.parse(cachedAuth) as AuthenticatedDashboardUser;
        setAuthenticatedUser(parsed);
        if (parsed.organizationId) {
          setCurrentOrgId(parsed.organizationId);
        }
      }
    } catch {
      // ignore
    }
    setAuthChecked(true);
    try {
      const cached = localStorage.getItem('travora_fleet_feedback');
      if (cached) setFeedback(JSON.parse(cached));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('travora_current_org', currentOrgId);
  }, [currentOrgId]);

  useEffect(() => {
    try {
      localStorage.setItem('travora_fleet_feedback', JSON.stringify(feedback));
    } catch {
      // ignore
    }
  }, [feedback]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  // Real-time Firestore subscriptions
  useEffect(() => {
    const unsubVehicles = subscribeVehicles(
      (data) => {
        if (data.length > 0) {
          setVehicles((prev) => {
            const others = prev.filter((v) => v.organizationId && v.organizationId !== currentOrgId);
            return [...data, ...others];
          });
          setIsFirebaseLive(true);
        }
      },
      () => setIsFirebaseLive(false),
      currentOrgId
    );

    const unsubDrivers = subscribeDrivers(
      (data) => {
        if (data.length > 0) {
          setDrivers((prev) => {
            const others = prev.filter((d) => d.organizationId && d.organizationId !== currentOrgId);
            return [...data, ...others];
          });
          setIsFirebaseLive(true);
        }
      },
      undefined,
      currentOrgId
    );

    const unsubTours = subscribeTours(
      (data) => {
        if (data.length > 0) {
          setTours((prev) => {
            const others = prev.filter((t) => t.organizationId && t.organizationId !== currentOrgId);
            return [...data, ...others];
          });
        }
      },
      undefined,
      currentOrgId
    );

    const unsubMaintenance = subscribeMaintenance(
      (data) => {
        if (data.length > 0) {
          setMaintenance((prev) => {
            const others = prev.filter((m) => m.organizationId && m.organizationId !== currentOrgId);
            return [...data, ...others];
          });
        }
      },
      undefined,
      currentOrgId
    );

    const unsubFuel = subscribeFuelLogs(
      (data) => {
        if (data.length > 0) {
          setFuelLogs((prev) => {
            const others = prev.filter((f) => f.organizationId && f.organizationId !== currentOrgId);
            return [...data, ...others];
          });
        }
      },
      undefined,
      currentOrgId
    );

    const unsubFeedback = subscribeFeedback(
      (data) => {
        if (data.length > 0) {
          setFeedback((prev) => {
            const others = prev.filter((f) => f.organizationId && f.organizationId !== currentOrgId);
            return [...data, ...others];
          });
        }
      },
      undefined,
      currentOrgId
    );

    const unsubOrgs = subscribeOrganizations((data) => {
      if (data.length > 0) setOrganizations(data);
    });

    const unsubAdmins = subscribeAdminUsers((data) => {
      if (data && data.length > 0) setAdminUsers(data);
    });

    const unsubCustomTypes = subscribeCustomTypes(currentOrgId, (data) => {
      if (data.length > 0) {
        setCustomTypes((prev) => {
          const others = prev.filter((c) => c.organizationId !== currentOrgId);
          return [...data, ...others];
        });
      }
    });

    return () => {
      unsubVehicles();
      unsubDrivers();
      unsubTours();
      unsubMaintenance();
      unsubFuel();
      unsubFeedback();
      unsubOrgs();
      unsubAdmins();
      unsubCustomTypes();
    };
  }, [currentOrgId]);

  const currentOrg = useMemo(
    () => organizations.find((o) => o.id === currentOrgId) || organizations[0],
    [organizations, currentOrgId]
  );

  const orgVehicles = useMemo(
    () => vehicles.filter((v) => (v.organizationId || 'org-travora-munich') === currentOrgId),
    [vehicles, currentOrgId]
  );
  const orgDrivers = useMemo(
    () => drivers.filter((d) => (d.organizationId || 'org-travora-munich') === currentOrgId),
    [drivers, currentOrgId]
  );
  const orgTours = useMemo(
    () => tours.filter((t) => (t.organizationId || 'org-travora-munich') === currentOrgId),
    [tours, currentOrgId]
  );
  const orgMaintenance = useMemo(
    () => maintenance.filter((m) => (m.organizationId || 'org-travora-munich') === currentOrgId),
    [maintenance, currentOrgId]
  );
  const orgFuelLogs = useMemo(
    () => fuelLogs.filter((f) => (f.organizationId || 'org-travora-munich') === currentOrgId),
    [fuelLogs, currentOrgId]
  );
  const orgFeedback = useMemo(
    () => feedback.filter((fb) => (fb.organizationId || 'org-travora-munich') === currentOrgId),
    [feedback, currentOrgId]
  );

  const customMakes = useMemo(
    () =>
      customTypes
        .filter((t) => (t.organizationId || 'org-travora-munich') === currentOrgId && t.category === 'vehicle_make')
        .map((t) => t.value),
    [customTypes, currentOrgId]
  );
  const customCategories = useMemo(
    () =>
      customTypes
        .filter((t) => (t.organizationId || 'org-travora-munich') === currentOrgId && t.category === 'vehicle_category')
        .map((t) => t.value),
    [customTypes, currentOrgId]
  );
  const customLicenses = useMemo(
    () =>
      customTypes
        .filter((t) => (t.organizationId || 'org-travora-munich') === currentOrgId && t.category === 'license_category')
        .map((t) => t.value),
    [customTypes, currentOrgId]
  );
  const customClientTypes = useMemo(
    () =>
      customTypes
        .filter((t) => (t.organizationId || 'org-travora-munich') === currentOrgId && t.category === 'client_type')
        .map((t) => t.value),
    [customTypes, currentOrgId]
  );

  const activeFleetCount = orgVehicles.filter((v) => v.status === 'Active' || v.status === 'On Tour').length;
  const inServiceCount = orgVehicles.filter((v) => v.status === 'In service').length;
  const unavailableCount = orgVehicles.filter((v) => v.status === 'Unavailable').length;
  const alertCount = unavailableCount + orgMaintenance.filter((m) => m.status === 'In Progress').length;

  const knownCustomers = useMemo<TripCustomer[]>(() => {
    const map = new Map<string, TripCustomer>();
    tours.forEach((t) => {
      (t.customers || []).forEach((c) => {
        if (c.phone && c.name) {
          const digits = c.phone.replace(/[^0-9]/g, '');
          if (digits && !map.has(digits)) {
            map.set(digits, { name: c.name.trim(), phone: c.phone.trim() });
          }
        }
      });
    });
    return Array.from(map.values());
  }, [tours]);

  const displayedVehicles = orgVehicles.filter((v) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      v.plate.toLowerCase().includes(q) ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.assignedDriverName.toLowerCase().includes(q) ||
      (v.currentTour && v.currentTour.toLowerCase().includes(q))
    );
  });

  const showToast = (title: string, detail: string) => {
    setToastMessage({ title, detail });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSaveCustomType = async (category: CustomTypeItem['category'], value: string) => {
    const newItem: CustomTypeItem = {
      id: `type-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      organizationId: currentOrgId,
      category,
      value,
    };
    setCustomTypes((prev) => [...prev, newItem]);
    try {
      await addCustomTypeToFirestore(newItem);
      showToast('New Type Saved', `"${value}" saved to ${currentOrg?.code || 'org'} settings`);
    } catch {
      showToast('New Type Saved', `"${value}" added to organization catalog`);
    }
  };


  const handleAddVehicle = async (newVehicleData: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      ...newVehicleData,
      id: `veh-${Date.now()}`,
      organizationId: currentOrgId,
    };
    setVehicles((prev) => [newVehicle, ...prev]);
    try {
      await addVehicleToFirestore(newVehicle);
      showToast('Vehicle Added', `Vehicle ${newVehicle.plate} synced to Firestore`);
    } catch {
      showToast('Vehicle Added', `Vehicle ${newVehicle.plate} added to fleet register`);
    }
  };

  const handleAddDriver = async (newDriverData: Omit<Driver, 'id'>) => {
    const newDriver: Driver = {
      ...newDriverData,
      id: `drv-${Date.now()}`,
      organizationId: currentOrgId,
    };
    setDrivers((prev) => [newDriver, ...prev]);
    if (newDriver.assignedVehiclePlate) {
      setVehicles((prev) =>
        prev.map((v) =>
          v.plate === newDriver.assignedVehiclePlate
            ? { ...v, assignedDriverId: newDriver.id, assignedDriverName: newDriver.name }
            : v
        )
      );
    }
    try {
      await addDriverToFirestore(newDriver);
      showToast('Driver Onboarded', `${newDriver.name} synced to Firestore`);
    } catch (err) {
      console.error('Failed to sync driver to Firestore:', err);
      showToast('Driver Onboarded', `${newDriver.name} added to agency roster`);
    }
  };

  const handleAddTour = async (newTourData: Omit<TripTour, 'id'>) => {
    const newTour: TripTour = {
      ...newTourData,
      id: `tour-${Date.now()}`,
      organizationId: currentOrgId,
    };
    setTours((prev) => [newTour, ...prev]);

    if (newTour.vehiclePlate && newTour.vehiclePlate !== 'Pending Vehicle') {
      setVehicles((prev) =>
        prev.map((v) =>
          v.plate === newTour.vehiclePlate
            ? { ...v, currentTour: newTour.title, status: newTour.status === 'In Progress' ? 'On Tour' : v.status }
            : v
        )
      );
    }

    if (newTour.driverName && newTour.driverName !== 'Pending Driver' && newTour.status === 'In Progress') {
      setDrivers((prev) =>
        prev.map((d) => (d.name === newTour.driverName ? { ...d, status: 'On Tour' } : d))
      );
    }

    try {
      await addTourToFirestore(newTour);
      showToast('Tour Scheduled', `${newTour.title} (${newTour.tripCode}) synced to Firestore`);
    } catch {
      showToast('Tour Scheduled', `${newTour.title} (${newTour.tripCode}) added to manifest`);
    }

    if (newTour.driverName && newTour.driverName !== 'Pending Driver') {
      const assignedDriver = orgDrivers.find(
        (d) => d.name === newTour.driverName || d.id === newTour.driverName
      );
      if (assignedDriver) {
        try {
          await sendDriverFCMv1TripNotification(assignedDriver, newTour);
          showToast('FCM (V1) Notification Sent', `Trip assignment sent to ${assignedDriver.name}`);
        } catch {
          // ignore
        }
      }
    }
  };

  const handleUpdateStatus = async (vehicleId: string, newStatus: VehicleStatus) => {
    setVehicles((prev) => prev.map((v) => (v.id === vehicleId ? { ...v, status: newStatus } : v)));
    if (selectedVehicle?.id === vehicleId) {
      setSelectedVehicle((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
    try {
      await updateVehicleInFirestore(vehicleId, { status: newStatus });
      showToast('Status Updated', `Vehicle status changed to ${newStatus}`);
    } catch {
      showToast('Status Updated', `Vehicle status changed to ${newStatus}`);
    }
  };

  const handleReassignDriver = async (vehicleId: string, driverId: string | null, driverName: string) => {
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === vehicleId ? { ...v, assignedDriverId: driverId, assignedDriverName: driverName } : v
      )
    );
    setDrivers((prev) =>
      prev.map((d) => {
        if (d.id === driverId) {
          const veh = vehicles.find((v) => v.id === vehicleId);
          return { ...d, assignedVehiclePlate: veh ? veh.plate : null, status: 'On Tour' };
        }
        return d;
      })
    );
    if (selectedVehicle?.id === vehicleId) {
      setSelectedVehicle((prev) =>
        prev ? { ...prev, assignedDriverId: driverId, assignedDriverName: driverName } : null
      );
    }
    try {
      await updateVehicleInFirestore(vehicleId, { assignedDriverId: driverId, assignedDriverName: driverName });
      if (driverId) {
        const veh = vehicles.find((v) => v.id === vehicleId);
        await updateDriverInFirestore(driverId, {
          assignedVehiclePlate: veh ? veh.plate : null,
          status: 'On Tour',
        });
      }
    } catch {
      // local state updated
    }
    showToast('Driver Assigned', `${driverName} assigned to vehicle`);
  };

  const handleDeleteVehicle = async (vehicleId: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== vehicleId));
    try {
      await deleteVehicleFromFirestore(vehicleId);
      showToast('Vehicle Deleted', 'Vehicle removed from Firestore & active register');
    } catch {
      showToast('Vehicle Deleted', 'Vehicle removed from active fleet register');
    }
  };

  const handleUpdateVehicle = async (vehicleId: string, updates: Partial<Vehicle>) => {
    setVehicles((prev) => prev.map((v) => (v.id === vehicleId ? { ...v, ...updates } : v)));
    if (selectedVehicle?.id === vehicleId) {
      setSelectedVehicle((prev) => (prev ? { ...prev, ...updates } : null));
    }
    try {
      await updateVehicleInFirestore(vehicleId, updates);
      showToast('Vehicle Updated', `${updates.plate || 'Vehicle'} saved to Firestore`);
    } catch {
      showToast('Vehicle Updated', `${updates.plate || 'Vehicle'} updated in fleet register`);
    }
  };

  const handleUpdateDriver = async (driverId: string, updates: Partial<Driver>) => {
    setDrivers((prev) => prev.map((d) => (d.id === driverId ? { ...d, ...updates } : d)));
    try {
      await updateDriverInFirestore(driverId, updates);
      showToast('Driver Updated', `${updates.name || 'Driver'} saved to Firestore`);
    } catch {
      showToast('Driver Updated', `${updates.name || 'Driver'} updated in roster`);
    }
  };

  const handleDeleteDriver = async (driverId: string) => {
    setDrivers((prev) => prev.filter((d) => d.id !== driverId));
    setVehicles((prev) =>
      prev.map((v) =>
        v.assignedDriverId === driverId
          ? { ...v, assignedDriverId: null, assignedDriverName: 'Unassigned' }
          : v
      )
    );
    try {
      await deleteDriverFromFirestore(driverId);
      showToast('Driver Deleted', 'Driver removed from Firestore & agency roster');
    } catch {
      showToast('Driver Deleted', 'Driver removed from agency roster');
    }
  };

  const handleUpdateTour = async (tourId: string, updates: Partial<TripTour>) => {
    setTours((prev) => prev.map((t) => (t.id === tourId ? { ...t, ...updates } : t)));
    try {
      await updateTourInFirestore(tourId, updates);
      showToast('Tour Updated', `${updates.tripCode || 'Tour'} saved to Firestore`);
    } catch {
      showToast('Tour Updated', `${updates.tripCode || 'Tour'} updated in manifest`);
    }
  };

  const handleDeleteTour = async (tourId: string) => {
    setTours((prev) => prev.filter((t) => t.id !== tourId));
    try {
      await deleteTourFromFirestore(tourId);
      showToast('Tour Deleted', 'Tour removed from Firestore & manifest');
    } catch {
      showToast('Tour Deleted', 'Tour removed from manifest');
    }
  };

  const handleExportCsv = () => {
    const headers = ['Plate', 'Make', 'Model', 'Category', 'Year', 'Fuel', 'Status', 'Driver', 'Odometer(km)', 'Next Service'];
    const rows = orgVehicles.map((v) => [
      v.plate,
      v.make,
      v.model,
      `"${v.category}"`,
      v.year,
      v.fuelType,
      v.status,
      `"${v.assignedDriverName}"`,
      v.odometer,
      `"${v.nextService}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `travora_fleet_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Export Successful', 'Fleet vehicle roster exported as CSV');
  };

  const handleAddFeedback = async (newFeedback: TripFeedback) => {
    setFeedback((prev) => [newFeedback, ...prev]);
    try {
      await addFeedbackToFirestore(newFeedback);
      showToast('Feedback Logged', `Passenger survey recorded for trip ${newFeedback.tripCode}`);
    } catch {
      showToast('Feedback Logged', `Passenger review stored for trip ${newFeedback.tripCode}`);
    }
  };

  const getPageHeader = () => {
    switch (currentTab) {
      case 'overview':
        return { title: 'Fleet Overview', subtitle: 'Real-time telemetry, active tours, and fleet health analytics' };
      case 'drivers':
        return { title: 'Drivers & Chauffeurs', subtitle: 'Driver profiles, license categories, and assignments' };
      case 'trips':
        return { title: 'Trips & Tours', subtitle: 'Current passenger manifest and itinerary schedule' };
      case 'customers':
        return { title: 'Customers Directory', subtitle: 'Passenger directory with customer contact numbers and trip itineraries' };
      case 'fuel':
        return { title: 'Fuel & Expenses', subtitle: 'Operational fuel receipts and consumption efficiency' };
      case 'reports':
        return { title: 'Operational Reports & Analytics', subtitle: 'Audit trips, chauffeur performance, fuel efficiency, and customer reviews' };
      case 'notifications':
        return { title: 'Notifications & Alerts', subtitle: 'System broadcasts, maintenance alerts, and driver SOS events' };
      case 'settings':
        return { title: 'Agency Settings', subtitle: 'Manage fleet parameters, integrations, and preferences' };
      default:
        return { title: 'Vehicles', subtitle: 'Your fleet register and its current status' };
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('travora_dashboard_auth');
    setAuthenticatedUser(null);
  };

  const { title, subtitle } = getPageHeader();

  if (!authChecked) {
    return null;
  }

  if (!authenticatedUser) {
    return (
      <DashboardLogin
        adminUsers={adminUsers}
        superAdminEmail={superAdminEmail}
        superAdminPassword={superAdminPassword}
        onLoginSuccess={(user) => {
          setAuthenticatedUser(user);
          if (user.organizationId) {
            setCurrentOrgId(user.organizationId);
          }
        }}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-primary)]">
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        activeCount={activeFleetCount}
        inServiceCount={inServiceCount}
        alertsCount={alertCount}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={title}
          subtitle={subtitle}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          isDarkMode={isDarkMode}
          toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          notificationCount={alertCount}
          onOpenNotifications={() => setShowNotificationsModal(true)}
          isFirebaseLive={isFirebaseLive}
          currentOrg={currentOrg}
          onLogout={handleLogout}
        />

        <main className="flex-1 p-6 lg:p-8">
          {currentTab === 'vehicles' && (
            <VehiclesTable
              vehicles={displayedVehicles}
              onSelectVehicle={(v) => setSelectedVehicle(v)}
              onEditVehicle={(v) => setEditingVehicle(v)}
              onDeleteVehicle={handleDeleteVehicle}
              onOpenAddModal={() => setIsAddModalOpen(true)}
              onExportCsv={handleExportCsv}
            />
          )}

          {currentTab === 'overview' && (
            <OverviewView
              vehicles={orgVehicles}
              tours={orgTours}
              drivers={orgDrivers}
              onSelectVehicle={(v) => setSelectedVehicle(v)}
              onOpenAddTourModal={() => setIsAddTourModalOpen(true)}
            />
          )}

          {currentTab === 'drivers' && (
            <DriversView
              drivers={orgDrivers}
              vehicles={orgVehicles}
              onOpenAddDriverModal={() => setIsAddDriverModalOpen(true)}
              onEditDriver={(d) => setEditingDriver(d)}
              onDeleteDriver={handleDeleteDriver}
            />
          )}

          {currentTab === 'trips' && (
            <TripsView
              tours={orgTours}
              onOpenAddTourModal={() => setIsAddTourModalOpen(true)}
              onEditTour={(t) => setEditingTour(t)}
              onDeleteTour={handleDeleteTour}
            />
          )}

          {currentTab === 'customers' && (
            <CustomersView
              tours={orgTours}
              onNavigateToTrips={() => setCurrentTab('trips')}
            />
          )}

          {currentTab === 'fuel' && (
            <FuelCostsView
              fuelLogs={orgFuelLogs}
              onUpdateFuelStatus={async (fuelLogId, status) => {
                setFuelLogs((prev) =>
                  prev.map((f) => (f.id === fuelLogId ? { ...f, status } : f))
                );
                try {
                  await updateFuelLogInFirestore(fuelLogId, { status });
                  showToast(`Fuel Receipt ${status}`, `Updated fuel log ${fuelLogId} to ${status}`);
                } catch {
                  showToast(`Fuel Receipt ${status}`, `Updated local fuel log status to ${status}`);
                }
              }}
            />
          )}

          {currentTab === 'reports' && (
            <ReportsView
              trips={orgTours}
              drivers={orgDrivers}
              vehicles={orgVehicles}
              maintenance={orgMaintenance}
              fuelLogs={orgFuelLogs}
              feedback={orgFeedback}
              onAddFeedback={handleAddFeedback}
              currentOrg={currentOrg}
            />
          )}

          {currentTab === 'settings' && (
            <div className="rounded-2xl border border-slate-200 bg-white px-8 py-12 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <Bell01 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
                Manage fleet parameters, integrations, and preferences for your organization.
              </p>
              <div className="mt-5 flex justify-center">
                <Button color="primary" onPress={() => setCurrentTab('vehicles')}>
                  Return to Vehicles Register
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <AddVehicleModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddVehicle={handleAddVehicle}
        drivers={orgDrivers}
        customMakes={customMakes}
        customCategories={customCategories}
        onSaveCustomType={handleSaveCustomType}
      />

      <AddDriverModal
        isOpen={isAddDriverModalOpen}
        onClose={() => setIsAddDriverModalOpen(false)}
        onAddDriver={handleAddDriver}
        vehicles={orgVehicles}
        customLicenses={customLicenses}
        onSaveCustomType={handleSaveCustomType}
      />

      <AddTripModal
        isOpen={isAddTourModalOpen}
        onClose={() => setIsAddTourModalOpen(false)}
        onAddTour={handleAddTour}
        vehicles={orgVehicles}
        drivers={orgDrivers}
        customClientTypes={customClientTypes}
        onSaveCustomType={handleSaveCustomType}
        existingCustomers={knownCustomers}
      />

      <EditVehicleModal
        vehicle={editingVehicle}
        onClose={() => setEditingVehicle(null)}
        onSaveVehicle={handleUpdateVehicle}
        drivers={orgDrivers}
        customMakes={customMakes}
        customCategories={customCategories}
        onSaveCustomType={handleSaveCustomType}
      />

      <EditDriverModal
        driver={editingDriver}
        onClose={() => setEditingDriver(null)}
        onSaveDriver={handleUpdateDriver}
        vehicles={orgVehicles}
        customLicenses={customLicenses}
        onSaveCustomType={handleSaveCustomType}
      />

      <EditTripModal
        tour={editingTour}
        onClose={() => setEditingTour(null)}
        onSaveTour={handleUpdateTour}
        vehicles={orgVehicles}
        drivers={orgDrivers}
        customClientTypes={customClientTypes}
        onSaveCustomType={handleSaveCustomType}
      />

      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onUpdateStatus={handleUpdateStatus}
        onReassignDriver={handleReassignDriver}
        onDeleteVehicle={handleDeleteVehicle}
        onEditVehicle={(v) => setEditingVehicle(v)}
        drivers={orgDrivers}
      />

      <Modal
        isOpen={showNotificationsModal}
        onClose={() => setShowNotificationsModal(false)}
        title="Fleet Alerts & Notifications"
        icon={<Bell01 className="h-5 w-5" />}
        size="sm"
      >
        <div className="flex flex-col gap-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-800/50 dark:bg-amber-950/30">
            <div className="text-xs font-bold text-amber-800 dark:text-amber-300">
              HH-LP 7733 Scania R450 Scheduled Service
            </div>
            <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Brake rotor replacement due in 2 days. Workshop bay reserved.
            </div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 dark:border-rose-800/50 dark:bg-rose-950/30">
            <div className="text-xs font-bold text-rose-800 dark:text-rose-300">
              K-VL 8840 Bodywork Assessment
            </div>
            <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Insurance surveyor inspection booked for tomorrow morning.
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800/50 dark:bg-emerald-950/30">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              Pre-Trip Inspection Completed
            </div>
            <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Lukas Berger verified 6 safety points on Mercedes Sprinter B-MK 4821.
            </div>
          </div>
        </div>
      </Modal>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900 px-5 py-3.5 text-white shadow-2xl animate-fade-in">
          <CheckCircle className="h-5 w-5 text-emerald-400" />
          <div>
            <div className="text-xs font-bold">{toastMessage.title}</div>
            <div className="text-[11px] text-slate-300">{toastMessage.detail}</div>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ml-2 text-slate-400 hover:text-white cursor-pointer"
          >
            <XClose className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
