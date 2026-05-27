export enum TabId {
  HOME = 'home',
  SERVICES = 'services',
  PACKAGES = 'packages',
  CALCULATOR = 'calculator',
  BOOKING = 'booking',
  ABOUT = 'about',
  CONTACT = 'contact',
  LOCATIONS = 'locations',
  POLICIES = 'policies'
}

export interface AMCPackage {
  id: string;
  name: string;
  coverage: string;
  timings: string;
  responseTime: string;
  extraSiteVisit: string;
  networking: string;
  complementaryVisit: string;
  accountManager: string;
  targetCities: string;
  features: string[];
  pricing: Array<{
    range: string;
    price: string;
    note?: string;
  }>;
}

export type TicketStatus = 'raised' | 'assigned' | 'transit' | 'active' | 'resolved';

export interface SupportTicket {
  id: string;
  clientName: string;
  companyName?: string;
  phone: string;
  email: string;
  location: string;
  deviceType: 'Desktop' | 'Laptop' | 'All-in-One (AIO)' | 'Printer' | 'Server' | 'Network Router';
  issueType: string;
  description: string;
  createdAt: string;
  status: TicketStatus;
  assignedEngineer?: string;
  estimatedArrival?: string;
}

export interface RemoteLog {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'terminal';
}
