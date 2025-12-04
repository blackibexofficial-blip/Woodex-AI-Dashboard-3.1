

import { Product, Lead, Order, Conversation, Status, Template, Project, RoadmapPhase, Delivery, ShowroomVisitor, EQuotation, ShowroomSale, Agent, AutomationRule, SupportTicket } from './types';

// WoodEx 2.0 Product Catalog
export const MOCK_PRODUCTS: Product[] = [
  { id: 'WDX-CEO-001', name: 'Royal Prestige CEO Desk', category: 'Executive', price: 450000, stock: 0, status: Status.Active, rating: 4.9, inStoreStock: 2, onlineStock: 5, syncStatus: 'Synced' },
  { id: 'WDX-CEO-002', name: 'Imperial Luxury CEO Desk', category: 'Executive', price: 520000, stock: 0, status: Status.Active, rating: 4.8, inStoreStock: 1, onlineStock: 0, syncStatus: 'Synced' },
  { id: 'WDX-WS-001', name: 'Modular Hybrid Workstation', category: 'Workstations', price: 85000, stock: 0, status: Status.Active, rating: 4.6, inStoreStock: 10, onlineStock: 20, syncStatus: 'Pending' },
  { id: 'WDX-CHR-005', name: 'ErgoMaster High Back Chair', category: 'Seating', price: 45000, stock: 12, status: Status.Active, rating: 4.7, inStoreStock: 8, onlineStock: 15, syncStatus: 'Synced' },
  { id: 'WDX-STR-012', name: 'Executive File Cabinet', category: 'Storage', price: 35000, stock: 5, status: Status.LowStock, rating: 4.5, inStoreStock: 2, onlineStock: 3, syncStatus: 'Synced' },
  { id: 'WDX-CNF-003', name: 'Grand Boardroom Table (12-Seater)', category: 'Conference', price: 320000, stock: 0, status: Status.Active, rating: 4.9, inStoreStock: 0, onlineStock: 2, syncStatus: 'Synced' },
];

// --- REAL LEADS DATA ---
export const MOCK_LEADS: Lead[] = [
  { id: 'LD-09', srNo: 9, date: '10/01/2025', company: 'Green Brain', name: 'Hassan', contact: '333 4405830', designation: 'Ceo', location: 'Etihad Town Raiwind Road', leadSource: 'Client', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '', action: 'Hold', meetingDate: 'Monday, 27 January 2025', notes: 'Monday Visit', priority: 'Medium', value: '250k' },
  { id: 'LD-11', srNo: 11, date: '17/01/2025', company: 'Total Parco', name: 'Noman Ahmad', contact: '304 0101317', designation: 'Procurement', location: 'Kot ADDU Multan', leadSource: 'New Lead', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '', action: 'Hold', meetingDate: '', notes: 'Jun to July Expected', priority: 'High', value: '1.2M' },
  { id: 'LD-14', srNo: 14, date: '18/01/2025', company: 'Lahore Smart City', name: 'Sitwat Ul Islam', contact: '306 1440944', designation: 'Procurement', location: 'Lahore Smart City', leadSource: 'New Lead', category: 'Furniture', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: '', action: 'Hold', meetingDate: '', notes: 'Expecting Visit', priority: 'High', value: '500k' },
  { id: 'LD-01', srNo: 1, date: '01/01/2025', company: 'Shareef Edu', name: 'Amir', contact: '300 4326428', designation: 'Procurement', location: 'Jati Umra Lahore', leadSource: 'New Lead', category: 'Project', assignee: 'Nabeel', quotationStatus: 'Proposal/ Quotation', lastContact: '27/01/2025', action: 'Visit', meetingDate: 'done', notes: '', priority: 'Medium', value: '300k' },
  { id: 'LD-07', srNo: 7, date: '09/01/2025', company: 'CORMAT GROUP', name: 'Hassan', contact: '317 1759583', designation: 'Procurement', location: 'DHA Phase 8 Lahore', leadSource: 'New Lead', category: 'Project', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '', action: 'Meeting', meetingDate: 'Monday, 27 January 2025', notes: 'Monday Meeting', priority: 'High', value: '800k' },
  { id: 'LD-12', srNo: 12, date: '18/01/2025', company: 'PU', name: 'Riaz', contact: '308 0460965', designation: 'College Procurement Head', location: 'Punjab University Lahore', leadSource: 'New Lead', category: 'Project', assignee: 'Nabeel', quotationStatus: '', lastContact: '', action: 'Meeting', meetingDate: 'Monday, 27 January 2025', notes: 'Epaid website', priority: 'Low', value: '100k' },
  { id: 'LD-15', srNo: 15, date: '20/01/2025', company: 'Software House', name: 'Umar', contact: '323 5447273', designation: 'Ceo', location: 'Gulberg Lahore', leadSource: 'New Lead', category: 'Interior', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: '25/01/2025', action: 'Meeting', meetingDate: 'Tuesday, 28 January 2025', notes: 'Eating Space Size', priority: 'Medium', value: '450k' },
  { id: 'LD-19', srNo: 19, date: '22/01/2025', company: 'Wardah Cosmetic', name: 'Bilal', contact: '321 4488888', designation: '', location: 'Gullberg', leadSource: 'Client', category: 'Furniture', assignee: 'Nabeel', quotationStatus: 'Proposal/ Quotation', lastContact: '', action: 'Meeting', meetingDate: 'Monday, 27 January 2025', notes: 'Monday Visit', priority: 'High', value: '600k' },
  { id: 'LD-02', srNo: 2, date: '01/01/2025', company: 'Pakheim International Pharma', name: 'Hamza', contact: '333 4770600', designation: 'Ceo', location: 'Gajumata Kahna Lahore', leadSource: 'New Lead', category: 'Furniture', assignee: 'Imtiaz', quotationStatus: 'Done', lastContact: '', action: 'Close', meetingDate: '', notes: '', priority: 'Low', value: '200k' },
  { id: 'LD-05', srNo: 5, date: '02/01/2025', company: 'PACHEM GLOBAL', name: 'Rizwan', contact: '348 0565440', designation: 'Procurement', location: 'Model Town Lahore', leadSource: 'Client', category: 'Furniture', assignee: 'Imtiaz', quotationStatus: 'Done', lastContact: '24/01/2025', action: 'Visit', meetingDate: '', notes: '', priority: 'Medium', value: '350k' },
  { id: 'LD-13', srNo: 13, date: '18/01/2025', company: 'Tariq Electric', name: 'Tariq', contact: '310 4553301', designation: '', location: 'Branth Road Lahore', leadSource: 'Client', category: 'Furniture', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: '', action: 'Won', meetingDate: 'Tuesday, 28 January 2025', notes: '', priority: 'High', value: '900k' },
  { id: 'LD-03', srNo: 3, date: '01/01/2025', company: 'UP Team', name: 'Farhad', contact: '317 8388273', designation: 'Ceo', location: 'Bahawalpur', leadSource: 'New Lead', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '24/01/2025', action: 'Won', meetingDate: '', notes: '', priority: 'Medium', value: '150k' },
  { id: 'LD-04', srNo: 4, date: '01/01/2025', company: 'Waqas Bahria', name: 'Waqas', contact: '333 4371797', designation: '', location: 'Bahria Town', leadSource: 'Client', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '', action: 'Won', meetingDate: 'Friday, 31 January 2025', notes: '', priority: 'Medium', value: '250k' },
  { id: 'LD-06', srNo: 6, date: '09/01/2025', company: 'Mk Saloon', name: 'Zahid', contact: '300 8018471', designation: 'Ceo', location: 'DHA Phase 5', leadSource: 'Client', category: 'Interior', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: '', action: 'Won', meetingDate: '', notes: '', priority: 'Low', value: '80k' },
  { id: 'LD-08', srNo: 8, date: '10/01/2025', company: 'Devsinc', name: 'Yaqoob', contact: '302 0271837', designation: 'Procurement', location: 'DHA Phase 5', leadSource: 'Client', category: 'Furniture', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: '', action: 'Won', meetingDate: '', notes: '', priority: 'High', value: '2.5M' },
  { id: 'LD-10', srNo: 10, date: '14/01/2025', company: 'Sapphire', name: 'Zaheer', contact: '300 0441342', designation: 'Procurement Head', location: 'Gulberg Lahore', leadSource: 'New Lead', category: '', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: '', action: 'Won', meetingDate: '', notes: 'Expecting Call for Project', priority: 'High', value: '3.0M' },
  { id: 'LD-16', srNo: 16, date: '20/01/2025', company: 'Green Brain', name: 'Hassan', contact: '333 4405830', designation: 'Ceo', location: 'City Star Link road Lahore', leadSource: 'New Lead', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '', action: 'Not Responding', meetingDate: '', notes: '', priority: 'Low', value: '0' },
  { id: 'LD-17', srNo: 17, date: '21/01/2025', company: 'JSK Company', name: 'Jawad', contact: '303 3333330', designation: 'Ceo', location: 'Gulberg Lahore', leadSource: 'New Lead', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '25/01/2025', action: 'Won', meetingDate: '', notes: 'Chair Sample', priority: 'Medium', value: '120k' },
  { id: 'LD-18', srNo: 18, date: '22/01/2025', company: 'Devsinc', name: 'Yaqoob', contact: '302 0271837', designation: 'Procurement', location: 'DHA Phase 5', leadSource: 'Client', category: 'Furniture', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: 'dd/mm/yyyy', action: 'Won', meetingDate: '', notes: '', priority: 'High', value: '500k' },
  { id: 'LD-20', srNo: 20, date: '16/01/2025', company: 'Junaid Rehman Garden', name: 'Junid', contact: '82 10 7930 2220', designation: 'CEO', location: 'Rehman Garden Lahore', leadSource: '', category: '', assignee: 'Nabeel', quotationStatus: 'Done', lastContact: 'dd/mm/yyyy', action: 'Won', meetingDate: '', notes: '', priority: 'Medium', value: '400k' },
  { id: 'LD-22', srNo: 22, date: 'dd/mm/yyyy', company: 'Company', name: 'Faisal', contact: '331 9190999', designation: 'Designation', location: 'Location', leadSource: 'New Lead', category: 'Furniture', assignee: 'Abdullah', quotationStatus: 'Done', lastContact: '29/01/2025', action: 'Not Responding', meetingDate: '', notes: '', priority: 'Low', value: '0' },
  { id: 'LD-28', srNo: 28, date: '01/02/2025', company: 'Uniworth', name: 'Asif Qamar', contact: '92 322 7777906', designation: 'Procurement', location: 'Center Point, Gulberg-III, Lahore', leadSource: 'New Lead', category: 'Furniture', assignee: 'Nabeel', quotationStatus: 'Perposal/ Quotation', lastContact: '01/02/2025', action: '', meetingDate: '', notes: '', priority: 'High', value: '1.5M' },
  { id: 'LD-29', srNo: 29, date: 'dd/mm/yyyy', company: 'Usman', name: 'usman', contact: '304 1567215', designation: 'CEO', location: 'DHA Rehbar', leadSource: 'New Lead', category: '', assignee: '', quotationStatus: 'Done', lastContact: 'dd/mm/yyyy', action: 'Won', meetingDate: '', notes: '', priority: 'Medium', value: '300k' }
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'PRJ-24-001', name: 'HQ Renovation', client: 'TechVantage Systems', value: 'PKR 3.2M', status: Status.Active, health: 'On Track', deadline: 'Nov 30, 2025', progress: 65 },
  { id: 'PRJ-24-002', name: 'Executive Wing', client: 'Nexus Corp', value: 'PKR 1.5M', status: Status.Pending, health: 'At Risk', deadline: 'Dec 15, 2025', progress: 30 },
  { id: 'PRJ-24-003', name: 'Clinic Setup', client: 'Alvi Clinic', value: 'PKR 900K', status: Status.Completed, health: 'On Track', deadline: 'Oct 20, 2025', progress: 100 },
  { id: 'PRJ-24-004', name: 'Coworking Space A', client: 'Kickstart', value: 'PKR 5.5M', status: Status.Active, health: 'Delayed', deadline: 'Jan 10, 2026', progress: 15 },
];

export const MOCK_ORDERS: Order[] = [
  { 
    id: 'ORD-892', 
    customer: 'TechVantage Systems', 
    total: 540000, 
    itemsCount: 4, 
    status: Status.Completed, 
    date: 'Oct 24, 2025', 
    source: 'Showroom',
    paymentStatus: 'Paid',
    items: [
      { id: '1', name: 'Royal Prestige CEO Desk', qty: 1, price: 450000 },
      { id: '2', name: 'ErgoMaster Chair', qty: 3, price: 30000 }
    ]
  },
  { 
    id: 'ORD-891', 
    customer: 'Nexus Corp', 
    total: 210000, 
    itemsCount: 2, 
    status: Status.Pending, 
    date: 'Oct 23, 2025', 
    source: 'Web',
    paymentStatus: 'Unpaid',
    items: [
      { id: '1', name: 'Imperial Luxury CEO Desk', qty: 1, price: 210000 }
    ]
  },
  { 
    id: 'ORD-889', 
    customer: 'Private Client', 
    total: 85000, 
    itemsCount: 1, 
    status: Status.Completed, 
    date: 'Oct 22, 2025', 
    source: 'Showroom',
    paymentStatus: 'Paid',
    items: [
      { id: '1', name: 'Modular Workstation', qty: 1, price: 85000 }
    ]
  },
  { 
    id: 'ORD-888', 
    customer: 'Startup Hub', 
    total: 120000, 
    itemsCount: 5, 
    status: Status.InTransit, 
    date: 'Oct 21, 2025', 
    source: 'Web',
    paymentStatus: 'Paid',
    items: [
      { id: '1', name: 'Executive File Cabinet', qty: 5, price: 24000 }
    ]
  },
  { 
    id: 'ORD-887', 
    customer: 'Govt Office', 
    total: 1500000, 
    itemsCount: 12, 
    status: Status.Active, 
    date: 'Oct 20, 2025', 
    source: 'Showroom',
    paymentStatus: 'Partial',
    items: [
      { id: '1', name: 'Grand Boardroom Table', qty: 1, price: 320000 },
      { id: '2', name: 'Workstation Clusters', qty: 4, price: 295000 }
    ]
  },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'CONV-1',
    contactName: 'Arham Khan',
    company: 'TechVantage Systems',
    email: 'arham.k@techvantage.com',
    phone: '+92 300 123 4567',
    location: 'Lahore, PK',
    tags: ['Corporate', 'High Value', 'Negotiation'],
    sentiment: 'Positive',
    intent: 'Purchase',
    lastMessage: 'Can you send me the quotation for the CEO desk?',
    timestamp: '10:42 AM',
    unreadCount: 1,
    messages: [
      { id: 'm1', sender: 'user', text: 'Hi, I am interested in the Royal Prestige Desk for our new CEO office.', timestamp: '10:40 AM' },
      { id: 'sys1', sender: 'system', text: 'Ticket #9021 Created: "CEO Office Inquiry"', timestamp: '10:40 AM' },
      { id: 'm2', sender: 'agent', text: 'Hello Arham! Excellent choice. The Royal Prestige is our flagship model. It is available in Mahogany and Walnut finishes.', timestamp: '10:41 AM' },
      { id: 'm3', sender: 'user', text: 'Walnut matches our decor. Can you send me the quotation for the CEO desk including installation?', timestamp: '10:42 AM' },
    ]
  },
  {
    id: 'CONV-2',
    contactName: 'Ms. Sara',
    company: 'Nexus Corp',
    email: 'sara.admin@nexuscorp.pk',
    phone: '+92 333 987 6543',
    location: 'Islamabad, PK',
    tags: ['Inquiry', 'Logistics'],
    sentiment: 'Neutral',
    intent: 'Inquiry',
    lastMessage: 'Is delivery available to Islamabad?',
    timestamp: 'Yesterday',
    unreadCount: 0,
    messages: [
      { id: 'm1', sender: 'user', text: 'Hi there, do you deliver outside Lahore?', timestamp: '9:00 AM' },
      { id: 'm2', sender: 'bot', text: 'Hi! Yes, WoodEx delivers nationwide. For which city are you inquiring?', timestamp: '9:00 AM' },
      { id: 'm3', sender: 'user', text: 'Is delivery available to Islamabad specifically for bulk orders?', timestamp: '9:10 AM' },
    ]
  },
  {
    id: 'CONV-3',
    contactName: 'Mr. Bilal',
    company: 'StartUp Hub',
    email: 'bilal@hub.co',
    phone: '+92 321 555 8888',
    location: 'Karachi, PK',
    tags: ['Complaint', 'Urgent'],
    sentiment: 'Negative',
    intent: 'Complaint',
    lastMessage: 'My order is delayed by 3 days.',
    timestamp: 'Mon',
    unreadCount: 2,
    messages: [
      { id: 'm1', sender: 'user', text: 'Where is my order #ORD-889?', timestamp: 'Mon' },
      { id: 'm2', sender: 'user', text: 'My order is delayed by 3 days. This is unacceptable.', timestamp: 'Mon' },
    ]
  }
];

export const MOCK_TEMPLATES: Template[] = [
  { id: 't1', title: 'Greeting', text: 'Hello! Welcome to Woodex AI. How can I assist you with your office furniture needs today?' },
  { id: 't2', title: 'Send E-Quotation', text: 'I have generated the E-Quotation based on our discussion. Please find the attached PDF details.' },
  { id: 't3', title: 'Customization Policy', text: 'Since we operate on a zero-inventory, build-to-order model, we can fully customize dimensions and finishes. What are your requirements?' },
  { id: 't4', title: 'Lead Time Info', text: 'Our standard production timeline is 4-6 weeks to ensure premium quality and craftsmanship.' },
  { id: 't5', title: 'Warranty Info', text: 'This product is backed by our industry-leading 6-year structural warranty.' },
];

export const CHART_DATA = [
  { name: 'Month 1', revenue: 3.0, target: 3.0 },
  { name: 'Month 2', revenue: 3.2, target: 3.5 },
  { name: 'Month 3', revenue: 3.8, target: 4.2 },
  { name: 'Month 4', revenue: 4.5, target: 5.1 },
  { name: 'Month 5', revenue: 5.2, target: 6.0 },
  { name: 'Month 6', revenue: 5.8, target: 7.2 },
  { name: 'Month 7', revenue: 6.5, target: 7.5 },
];

export const ROADMAP_DATA: RoadmapPhase[] = [
  { phase: 'Phase 1', title: 'Foundation', duration: 'Months 1-3', focus: 'Fix UX, Transparent Pricing, Basic CRM', status: Status.OnTrack },
  { phase: 'Phase 2', title: 'Experience', duration: 'Months 2-6', focus: '3D/AR Configurator, KPI Dashboard', status: Status.Pending },
  { phase: 'Phase 3', title: 'Scale', duration: 'Months 6-12', focus: 'B2B Portal, FaaS, Geo-Expansion', status: Status.Pending },
];

export const MOCK_DELIVERIES: Delivery[] = [
  { 
    id: 'DLV-001', 
    orderId: 'ORD-889', 
    customer: 'Startup Hub', 
    address: 'Block 6, PECHS, Karachi', 
    status: Status.InTransit, 
    date: 'Oct 26, 2025', 
    driver: 'Ahmed Ali',
    vehicle: 'Suzuki Shehzore (LEC-1234)',
    trackingCode: 'WX-TRK-888',
    expectedDelivery: 'Oct 28, 2025',
    timeline: [
      { status: 'Order Placed', time: 'Oct 22, 09:00 AM', completed: true },
      { status: 'Production', time: 'Oct 22, 02:00 PM', completed: true },
      { status: 'Dispatched', time: 'Oct 25, 09:00 AM', completed: true },
      { status: 'Delivered', time: 'Estimated Oct 28', completed: false }
    ]
  },
  { 
    id: 'DLV-002', 
    orderId: 'ORD-892', 
    customer: 'TechVantage Systems', 
    address: 'DHA Phase 5, Lahore', 
    status: Status.Scheduled, 
    date: 'Oct 28, 2025', 
    driver: 'Bilal Khan',
    vehicle: 'Toyota Hilux (LHR-999)',
    trackingCode: 'WX-TRK-892',
    expectedDelivery: 'Oct 28, 2025',
    timeline: [
      { status: 'Order Placed', time: 'Oct 24, 11:30 AM', completed: true },
      { status: 'Production', time: 'Oct 25, 09:00 AM', completed: true },
      { status: 'Dispatched', time: '-', completed: false },
      { status: 'Delivered', time: '-', completed: false }
    ]
  },
  { 
    id: 'DLV-003', 
    orderId: 'ORD-889', 
    customer: 'Private Client', 
    address: 'F-7/2, Islamabad', 
    status: Status.Delivered, 
    date: 'Oct 24, 2025', 
    driver: 'Rashid Mehmood',
    vehicle: 'Hyundai Porter (ISL-555)',
    trackingCode: 'WX-TRK-889',
    expectedDelivery: 'Oct 24, 2025',
    timeline: [
      { status: 'Order Placed', time: 'Oct 22, 09:00 AM', completed: true },
      { status: 'Production', time: 'Oct 22, 02:00 PM', completed: true },
      { status: 'Dispatched', time: 'Oct 23, 08:00 AM', completed: true },
      { status: 'Delivered', time: 'Oct 24, 05:00 PM', completed: true }
    ]
  },
];

export const MOCK_SHOWROOM_VISITORS: ShowroomVisitor[] = [
  { id: 'VST-045', name: 'Mr. Asif', purpose: 'Consultation', checkInTime: '10:30 AM', status: 'Active', assignedAgent: 'Sara', notes: 'Interested in CEO Desk customization' },
  { id: 'VST-044', name: 'Mrs. Huma', purpose: 'Browsing', checkInTime: '10:15 AM', status: 'Active', assignedAgent: 'Ali', notes: 'Looking for home office chair' },
  { id: 'VST-043', name: 'Design Studio Team', purpose: 'Consultation', checkInTime: '09:45 AM', status: 'Checked Out', checkOutTime: '11:00 AM', assignedAgent: 'Omer', notes: 'Bulk order discussion for new office' },
];

export const MOCK_SHOWROOM_SALES: ShowroomSale[] = [
  { id: 'SALE-101', agent: 'Sara', amount: 450000, items: 2, time: '11:30 AM' },
  { id: 'SALE-102', agent: 'Ali', amount: 85000, items: 1, time: '12:15 PM' },
];

// --- E-Quotation & Invoice Master Data ---

export const MOCK_EQUOTATIONS: EQuotation[] = [
  {
    id: 'WF-10050',
    type: 'INVOICE',
    puNumber: '',
    clientName: 'Waqas Bahria',
    location: 'Bahria Town',
    status: 'Paid',
    date: '21/01/2025',
    deliveryDate: '31/01/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 316000,
      receivedAmount: 316000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10051',
    type: 'INVOICE',
    clientName: 'Mk Saloon',
    location: 'DHA Phase 5',
    status: 'Partially Payment',
    date: '10/01/2025',
    deliveryDate: 'dd/mm/yyyy',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 700000,
      receivedAmount: 600000,
      balance: 100000,
      advance: 0,
      balanceDue: 100000
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10052',
    type: 'INVOICE',
    clientName: 'Junaid Rehman Garden',
    location: 'Rehman Garden Lahore',
    status: 'Paid',
    date: '15/01/2025',
    deliveryDate: 'dd/mm/yyyy',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 305000,
      receivedAmount: 305000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10053',
    type: 'INVOICE',
    clientName: 'Junaid Rehman Garden',
    location: 'Rehman Garden Lahore',
    status: 'Paid',
    date: '16/01/2025',
    deliveryDate: 'dd/mm/yyyy',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 445000,
      receivedAmount: 445000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10054',
    type: 'INVOICE',
    clientName: 'Green Brain',
    location: 'City Star Link road Lahore',
    status: 'Paid',
    date: '18/01/2025',
    deliveryDate: 'dd/mm/yyyy',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 160000,
      receivedAmount: 160000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10055',
    type: 'INVOICE',
    clientName: 'sarfaraz',
    location: 'Zainab Tower',
    status: 'Paid',
    date: '19/01/2025',
    deliveryDate: '26/01/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 20000,
      receivedAmount: 20000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10056',
    type: 'INVOICE',
    puNumber: '1137',
    clientName: 'Devsinc',
    location: 'DHA Phase 5',
    status: 'After Delivery',
    date: '23/01/2025',
    deliveryDate: '04/02/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 109000,
      receivedAmount: 109000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10057',
    type: 'INVOICE',
    puNumber: '1152',
    clientName: 'Devsinc',
    location: 'DHA Phase 5',
    status: 'After Delivery',
    date: '24/01/2025',
    deliveryDate: '04/02/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 153000,
      receivedAmount: 153000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10058',
    type: 'INVOICE',
    clientName: 'JSK Company',
    location: 'Gulberg Lahore',
    status: 'Paid',
    date: '25/01/2025',
    deliveryDate: '31/01/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 10000,
      receivedAmount: 10000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10059',
    type: 'INVOICE',
    clientName: 'Tariq Electric',
    location: 'Branth Road Lahore',
    status: 'Partially Payment',
    date: '31/01/2025',
    deliveryDate: '31/01/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 370000,
      receivedAmount: 370000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10060',
    type: 'INVOICE',
    clientName: 'Waqas Bahria',
    location: 'Bahria Town',
    status: 'Partially Payment',
    date: '31/01/2025',
    deliveryDate: '31/01/2025',
    expiryDate: '',
    items: [],
    financials: {
      subtotal: 90000,
      receivedAmount: 90000,
      balance: 0,
      advance: 0,
      balanceDue: 0
    },
    validityDays: 0,
    advancePercent: 0,
    deliveryTime: '',
    transportationTerms: ''
  },
  {
    id: 'WF-10104',
    type: 'QUOTATION',
    clientName: 'Pachem Global',
    location: 'Model Town, Lahore',
    status: Status.Pending,
    date: '2025-11-22',
    expiryDate: '2025-12-07',
    validityDays: 15,
    advancePercent: 75,
    deliveryTime: '6 to 7 Days',
    transportationTerms: 'Outstation charges depend on city, quantity and load',
    items: [
      { id: '1', srNo: 1, item: 'Gray Night Marble', description: 'Gray Night marble size 42" x 24" center hole and edge polish', qty: 1, unitPrice: 10000, total: 10000 },
      { id: '2', srNo: 2, item: 'Vanity', description: 'Box PVC Sheet Box PVC Louver front size 23" x 41 in. height 12" bottom shelf size 20" x 41"', qty: 1, unitPrice: 20000, total: 20000 },
      { id: '3', srNo: 3, item: 'Mirror Glass', description: 'Mirror glass pasting over wooden box size 42" x 46" base light strip', qty: 1, unitPrice: 15000, total: 15000 },
    ],
    financials: {
      subtotal: 45000,
      rent: 0,
      advance: 0,
      tax: 0,
      shipping: 0,
      balanceDue: 45000
    }
  }
];

export const MOCK_AGENTS: Agent[] = [
  { id: 'AGT-001', name: 'Sara Khan', email: 'sara@woodex.pk', role: 'Sales Lead', status: 'Online', activeChats: 4 },
  { id: 'AGT-002', name: 'Ali Raza', email: 'ali@woodex.pk', role: 'Support Specialist', status: 'Busy', activeChats: 2 },
  { id: 'AGT-003', name: 'Omer Farooq', email: 'omer@woodex.pk', role: 'Sales Representative', status: 'Offline', activeChats: 0 },
];

export const MOCK_RULES: AutomationRule[] = [
  { id: 'RULE-1', name: 'After Hours Auto-Reply', trigger: 'Message Received', condition: 'Outside Business Hours', action: 'Send "We are currently closed..."', active: true },
  { id: 'RULE-2', name: 'High Value Lead Tag', trigger: 'Keyword Match', condition: 'Message contains "Bulk" or "CEO"', action: 'Add Tag: "High Value"', active: true },
  { id: 'RULE-3', name: 'Complaint Escalation', trigger: 'Sentiment Analysis', condition: 'Sentiment is Negative', action: 'Notify Manager', active: false },
];

export const MOCK_SUPPORT_QUEUE: SupportTicket[] = [
  { 
    id: 'TKT-9001', 
    customer: 'TechVantage Systems', 
    issue: 'Delivery Delay Inquiry', 
    priority: 'High', 
    status: 'Open', 
    time: '15 min ago',
    history: [
      { id: 'm1', sender: 'user', text: 'Where is my order? It was supposed to be here yesterday.', timestamp: '10:00 AM' }
    ]
  },
  { 
    id: 'TKT-9002', 
    customer: 'Private Client', 
    issue: 'Wrong Item Received', 
    priority: 'Medium', 
    status: 'Pending', 
    time: '2 hours ago',
    history: [
      { id: 'm1', sender: 'user', text: 'I received a grey chair instead of black.', timestamp: '08:30 AM' },
      { id: 'm2', sender: 'agent', text: 'I apologize for the mix-up. Let me check the order details.', timestamp: '08:35 AM' }
    ]
  }
];
