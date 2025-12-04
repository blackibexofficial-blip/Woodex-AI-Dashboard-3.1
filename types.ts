

export enum Status {
  Active = 'Active',
  Pending = 'Pending',
  Completed = 'Completed',
  New = 'New',
  LowStock = 'Low Stock',
  OnTrack = 'On Track',
  Delayed = 'Delayed',
  AtRisk = 'At Risk', // New
  Phase1 = 'Foundation',
  Phase2 = 'Experience',
  Phase3 = 'Scale',
  Scheduled = 'Scheduled',
  InTransit = 'In Transit',
  Delivered = 'Delivered',
  Draft = 'Draft',
  Sent = 'Sent',
  Accepted = 'Accepted',
  Approved = 'Approved',
  Rejected = 'Rejected',
  Contacted = 'Contacted',
  Qualified = 'Qualified',
  Proposal = 'Proposal',
  Won = 'Won',
  Paid = 'Paid',
  Overdue = 'Overdue',
  Processing = 'Processing',
  ReadyForPickup = 'Ready for Pickup'
}

export interface Metric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: any;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: Status;
  rating: number;
  inStoreStock?: number;
  onlineStock?: number;
  syncStatus?: 'Synced' | 'Pending';
}

export interface Lead {
  id: string;
  srNo: number;
  date: string;
  company: string;
  name: string;
  contact: string;
  designation: string;
  location: string;
  leadSource: string; 
  category: string; 
  assignee: string;
  quotationStatus: string; 
  lastContact: string;
  action: string; 
  meetingDate: string;
  notes: string;
  status?: Status; 
  value?: string;
  priority?: 'High' | 'Medium' | 'Low';
}

export interface Message {
  id: string;
  sender: 'user' | 'agent' | 'system' | 'bot';
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  contactName: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  tags: string[];
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  messages: Message[];
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  intent: 'Purchase' | 'Support' | 'Inquiry' | 'Complaint';
  notes?: string;
}

export type OrderSource = 'Web' | 'Showroom';
export type PaymentStatus = 'Paid' | 'Unpaid' | 'Partial' | 'COD';

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  customer: string;
  email?: string;
  phone?: string;
  total: number; // Changed to number for calculations
  itemsCount: number;
  status: Status;
  date: string;
  source: OrderSource;
  paymentStatus: PaymentStatus;
  shippingAddress?: string;
  items: OrderItem[];
}

export interface Project {
  id: string;
  name: string;
  client: string;
  value: string;
  status: Status; // Active, Completed, etc
  health: 'On Track' | 'At Risk' | 'Delayed'; // New for Alert System
  deadline: string;
  progress: number;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  focus: string;
  status: Status;
}

export interface Template {
  id: string;
  title: string;
  text: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  customer: string;
  address: string;
  status: Status;
  date: string;
  driver: string;
  timeline?: { status: string; time: string; completed: boolean }[]; // New for Tracking
  vehicle?: string;
  trackingCode?: string;
  expectedDelivery?: string;
}

export interface DeliveryUpdate {
  status: string;
  timestamp: string;
  note?: string;
}

export interface ShowroomVisitor {
  id: string;
  name: string;
  phone?: string;
  purpose: 'Browsing' | 'Consultation' | 'Pickup';
  checkInTime: string;
  checkOutTime?: string;
  status: 'Active' | 'Checked Out';
  assignedAgent?: string;
  notes?: string;
}

export interface ShowroomSale {
  id: string;
  agent: string;
  amount: number;
  items: number;
  time: string;
}

// --- E-Quotation Master Solution Types ---

export type DocumentType = 'QUOTATION' | 'INVOICE';

export interface QuotationItem {
  id: string;
  srNo: number;
  item: string;
  description: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface QuotationFinancials {
  subtotal: number;
  rent?: number;
  discount?: number;
  advance: number;
  taxRate?: number;
  tax?: number;
  shipping?: number;
  balanceDue: number;
  receivedAmount?: number;
  balance?: number;
}

export interface EQuotation {
  id: string;
  type: DocumentType;
  linkedInvoiceId?: string;
  
  // Invoice Specific
  puNumber?: string;
  receivedAmount?: number;
  balance?: number;
  deliveryDate?: string;
  invoiceNote?: string; 

  clientName: string;
  location: string;
  phone?: string;
  
  items: QuotationItem[];
  financials: QuotationFinancials;
  
  status: Status | 'Paid' | 'Partially Payment' | 'After Delivery' | 'Pending Payment';
  date: string;
  expiryDate: string;
  
  validityDays: number;
  advancePercent: number;
  deliveryTime: string;
  transportationTerms: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'info' | 'success';
  timestamp: string;
  read: boolean;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Online' | 'Offline' | 'Busy';
  activeChats: number;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  condition: string;
  action: string;
  active: boolean;
}

export interface SupportTicket {
  id: string;
  customer: string;
  issue: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Resolved' | 'Pending';
  time: string;
  history: Message[];
}
