
import { 
  MOCK_PRODUCTS, 
  MOCK_LEADS, 
  MOCK_ORDERS, 
  MOCK_PROJECTS, 
  MOCK_CONVERSATIONS,
  MOCK_DELIVERIES,
  MOCK_EQUOTATIONS,
  MOCK_SHOWROOM_VISITORS,
  CHART_DATA,
  ROADMAP_DATA
} from '../constants';
import { Product, Lead, Order, Project, Conversation, Delivery, EQuotation, ShowroomVisitor } from '../types';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Initialize Supabase from LocalStorage (Real-time configuration)
const supabaseUrl = localStorage.getItem('woodex_supabase_url');
const supabaseKey = localStorage.getItem('woodex_supabase_key');

let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey);
    console.log("DataService: Connected to Supabase Live");
  } catch (e) {
    console.error("DataService: Failed to init Supabase", e);
  }
} else {
  console.log("DataService: Using Mock Data (No Keys Found)");
}

// In-memory store for mock data mutations during session
let localLeads = [...MOCK_LEADS];
let localOrders = [...MOCK_ORDERS];
let localQuotations = [...MOCK_EQUOTATIONS];
let localProducts = [...MOCK_PRODUCTS];

export const DataService = {
  
  getDashboardMetrics: async () => {
    // In a real scenario, we would aggregate this from Supabase tables
    return new Promise(resolve => {
      setTimeout(() => resolve({
        revenue: "PKR 5.1M",
        activeProjects: 4,
        avgProjectValue: "PKR 850K",
        netProfit: "35%"
      }), 800);
    });
  },

  getChartData: async () => {
    return CHART_DATA;
  },

  getRoadmap: async () => {
    return ROADMAP_DATA;
  },

  getProjects: async (): Promise<Project[]> => {
    if (supabase) {
      const { data, error } = await supabase.from('projects').select('*');
      if (!error && data && data.length > 0) return data as any;
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_PROJECTS), 600); 
    });
  },

  // --- LEADS ---

  getLeads: async (): Promise<Lead[]> => {
    if (supabase) {
      const { data, error } = await supabase.from('leads').select('*');
      if (!error && data) return data as any;
    }
    return new Promise((resolve) => setTimeout(() => resolve(localLeads), 500));
  },

  addLead: async (lead: Lead): Promise<Lead> => {
    if (supabase) {
      const { data, error } = await supabase.from('leads').insert([lead]).select().single();
      if (!error && data) return data as any;
    }
    // Mock Fallback
    localLeads = [lead, ...localLeads];
    return new Promise((resolve) => setTimeout(() => resolve(lead), 500));
  },

  updateLead: async (id: string, updates: Partial<Lead>): Promise<Lead | null> => {
    if (supabase) {
        const { data, error } = await supabase.from('leads').update(updates).eq('id', id).select().single();
        if (!error && data) return data as any;
    }
    // Mock Fallback
    localLeads = localLeads.map(l => l.id === id ? { ...l, ...updates } : l);
    const updated = localLeads.find(l => l.id === id) || null;
    return new Promise((resolve) => setTimeout(() => resolve(updated), 300));
  },

  // --- PRODUCTS ---

  getProducts: async (): Promise<Product[]> => {
    if (supabase) {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data) return data as any;
    }
    return new Promise((resolve) => setTimeout(() => resolve(localProducts), 400));
  },

  addProduct: async (product: Product): Promise<Product> => {
    if (supabase) {
        const { data, error } = await supabase.from('products').insert([product]).select().single();
        if (!error && data) return data as any;
    }
    localProducts = [product, ...localProducts];
    return new Promise((resolve) => setTimeout(() => resolve(product), 400));
  },

  syncProductsFromWebsite: async (): Promise<{ added: number; updated: number }> => {
    // Simulate fetching from an external API or Website Database
    console.log("Syncing products from Live Website...");
    
    // In a real app, this would fetch from a secondary API endpoint
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock result
    return { added: 3, updated: 12 };
  },

  // --- ORDERS ---

  getOrders: async (): Promise<Order[]> => {
    if (supabase) {
        const { data, error } = await supabase.from('orders').select('*');
        if (!error && data) return data as any;
    }
    return new Promise((resolve) => setTimeout(() => resolve(localOrders), 500));
  },

  addOrder: async (order: Order): Promise<Order> => {
    if (supabase) {
        const { data, error } = await supabase.from('orders').insert([order]).select().single();
        if (!error && data) return data as any;
    }
    localOrders = [order, ...localOrders];
    return new Promise((resolve) => setTimeout(() => resolve(order), 500));
  },

  // --- CRM & OTHERS ---

  getConversations: async (): Promise<Conversation[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_CONVERSATIONS), 300));
  },

  getDeliveries: async (): Promise<Delivery[]> => {
    return MOCK_DELIVERIES;
  },

  getQuotations: async (): Promise<EQuotation[]> => {
    return localQuotations; // Using local variable to allow adding quotes in session
  },

  addQuotation: async (quote: EQuotation): Promise<EQuotation> => {
      localQuotations = [quote, ...localQuotations];
      return quote;
  },

  getShowroomVisitors: async (): Promise<ShowroomVisitor[]> => {
    return MOCK_SHOWROOM_VISITORS;
  }
};
