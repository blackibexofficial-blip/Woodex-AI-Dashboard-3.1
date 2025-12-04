
import React, { useState, useEffect } from 'react';
import { Product, Status } from '../types';
import { DataService } from '../services/dataService';
import { Edit, Trash2, Plus, Filter, Download, Upload, AlertCircle, CheckCircle, Package, Search, X, Loader2 } from 'lucide-react';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showImportMenu, setShowImportMenu] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Product Form
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', category: 'Executive', price: 0, stock: 0, status: Status.Active
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    const data = await DataService.getProducts();
    setProducts(data);
    setIsLoading(false);
  };

  const handleImport = async () => {
    setShowImportMenu(false);
    setIsSyncing(true);
    // Simulate sync
    const result = await DataService.syncProductsFromWebsite();
    // Simulate refresh
    await loadProducts();
    setIsSyncing(false);
    alert(`Sync Complete!\nAdded: ${result.added}\nUpdated: ${result.updated}`);
  };

  const handleAddProduct = async () => {
    const productToAdd: Product = {
        id: `WDX-NEW-${Math.floor(Math.random() * 1000)}`,
        name: newProduct.name || 'New Product',
        category: newProduct.category || 'General',
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        status: Status.Active,
        rating: 0,
        inStoreStock: Number(newProduct.stock),
        onlineStock: 0,
        syncStatus: 'Pending'
    };
    
    await DataService.addProduct(productToAdd);
    await loadProducts();
    setShowAddModal(false);
    setNewProduct({ name: '', category: 'Executive', price: 0, stock: 0, status: Status.Active });
  };

  // Metrics
  const totalProducts = products.length;
  const inStock = products.filter(p => p.stock > 5).length;
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  const renderAddModal = () => {
    if (!showAddModal) return null;
    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-[#1E1E1E] border border-woodex-600 rounded-xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="p-5 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
                    <h3 className="text-lg font-bold text-white">Add New Product</h3>
                    <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white"><X size={20}/></button>
                </div>
                <div className="p-6 space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Product Name</label>
                        <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400">Category</label>
                        <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white">
                            <option value="Executive">Executive</option>
                            <option value="Workstations">Workstations</option>
                            <option value="Seating">Seating</option>
                            <option value="Storage">Storage</option>
                            <option value="Conference">Conference</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400">Price (PKR)</label>
                            <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400">Initial Stock</label>
                            <input type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})} className="w-full bg-[#121212] border border-woodex-600 rounded px-3 py-2 text-sm text-white focus:border-[#78be20] outline-none" />
                        </div>
                    </div>
                </div>
                <div className="p-5 border-t border-woodex-600 flex justify-end gap-3 bg-[#1E1E1E]">
                    <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors">Cancel</button>
                    <button onClick={handleAddProduct} className="px-6 py-2 bg-[#78be20] hover:bg-[#68a61b] text-white rounded-lg text-sm font-bold shadow-lg">Save Product</button>
                </div>
            </div>
        </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderAddModal()}
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Product Catalog</h2>
          <p className="text-gray-400 text-sm mt-1">Manage your product inventory and pricing</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <button 
                onClick={() => setShowImportMenu(!showImportMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-woodex-600 rounded-lg text-sm text-gray-300 hover:text-white hover:border-gray-500 transition-colors"
            >
                {isSyncing ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                Import
            </button>
            {showImportMenu && (
                <div className="absolute top-full mt-2 right-0 w-48 bg-[#1E1E1E] border border-woodex-600 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in duration-150">
                    <button onClick={handleImport} className="w-full text-left px-4 py-3 hover:bg-[#252525] text-sm text-gray-300 hover:text-white flex items-center gap-2">
                        <Upload size={14}/> Import CSV
                    </button>
                    <button onClick={handleImport} className="w-full text-left px-4 py-3 hover:bg-[#252525] text-sm text-gray-300 hover:text-white flex items-center gap-2">
                        <Download size={14}/> Download Template
                    </button>
                    <button onClick={handleImport} className="w-full text-left px-4 py-3 hover:bg-[#252525] text-sm text-blue-400 hover:text-blue-300 flex items-center gap-2 border-t border-woodex-600">
                        <Loader2 size={14}/> Sync from Website
                    </button>
                </div>
            )}
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-woodex-600 rounded-lg text-sm text-gray-300 hover:text-white transition-colors">
            <Download size={16} /> Export
          </button>
          
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#00b4d8] hover:bg-[#0096c7] rounded-lg text-sm text-white font-bold transition-colors shadow-lg shadow-[#00b4d8]/20"
          >
            <Plus size={16} /> Add Product
          </button>
        </div>
      </div>

      {/* Inventory Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#1E1E1E] p-5 rounded-xl border border-woodex-600">
            <div className="text-xs text-gray-500 uppercase font-bold mb-2">Total Products</div>
            <div className="text-3xl font-bold text-white">{totalProducts}</div>
        </div>
        <div className="bg-[#1E1E1E] p-5 rounded-xl border border-woodex-600">
            <div className="text-xs text-green-500 uppercase font-bold mb-2">In Stock</div>
            <div className="text-3xl font-bold text-green-400">{inStock}</div>
        </div>
        <div className="bg-[#1E1E1E] p-5 rounded-xl border border-woodex-600">
            <div className="text-xs text-orange-500 uppercase font-bold mb-2">Low Stock</div>
            <div className="text-3xl font-bold text-orange-400">{lowStock}</div>
        </div>
        <div className="bg-[#1E1E1E] p-5 rounded-xl border border-woodex-600">
            <div className="text-xs text-red-500 uppercase font-bold mb-2">Out of Stock</div>
            <div className="text-3xl font-bold text-red-400">{outOfStock}</div>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-[#1E1E1E] rounded-xl border border-woodex-600 overflow-hidden">
        <div className="p-4 border-b border-woodex-600 flex justify-between items-center bg-[#252525]">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="bg-[#1E1E1E] border border-woodex-600 rounded-lg pl-9 pr-3 py-1.5 text-sm text-white w-64 focus:border-[#78be20] outline-none" 
                />
            </div>
            <button className="flex items-center gap-2 text-xs text-gray-400 hover:text-white px-3 py-1.5 border border-woodex-600 rounded-lg hover:bg-[#333]">
                <Filter size={14} /> Filter
            </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-[#1a1a1a] text-xs uppercase font-semibold border-b border-woodex-600 text-gray-500">
              <tr>
                <th className="px-6 py-4">Product Info</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-woodex-600">
              {isLoading ? (
                 <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500">Loading inventory...</td>
                 </tr>
              ) : products.map((product) => (
                <tr key={product.id} className="hover:bg-[#252525]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center text-[10px] text-gray-600 font-bold border border-gray-700">
                        IMG
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{product.name}</div>
                        <div className="text-xs text-gray-500 font-mono mt-0.5">{product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-[#252525] border border-woodex-600 px-2 py-1 rounded text-xs text-gray-300">
                        {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-white font-bold font-mono">
                    ${product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                         <div 
                            className={`h-full rounded-full ${product.stock < 5 ? 'bg-red-500' : 'bg-[#78be20]'}`} 
                            style={{ width: `${Math.min(product.stock * 2, 100)}%` }}
                         ></div>
                      </div>
                      <span className={`text-xs font-medium ${product.stock === 0 ? 'text-gray-600' : 'text-white'}`}>{product.stock}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                      product.status === 'Active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                      product.status === 'Low Stock' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 
                      'bg-gray-700/30 text-gray-500 border border-gray-700'
                    }`}>
                      {product.stock === 0 ? 'Out of Stock' : product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-colors"><Edit size={16} /></button>
                      <button className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Products;
