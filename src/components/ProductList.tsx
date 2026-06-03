import React, { useState, useMemo } from 'react';
import { Search, Eye, ChevronRight, Check, X, ShieldCheck, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import { Product, ProductCategory } from '../types';

interface ProductListProps {
  onAddToCart: (product: Product) => void;
  savedProductsIds: string[];
}

export default function ProductList({ onAddToCart, savedProductsIds }: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Available brands depending on chosen category
  const brands = useMemo(() => {
    const list = PRODUCTS.filter(p => activeCategory === 'all' || p.category === activeCategory);
    const uniqueBrands = Array.from(new Set(list.map(p => p.brand)));
    return ['all', ...uniqueBrands];
  }, [activeCategory]);

  // Filtered lists
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.specs.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [searchQuery, activeCategory, selectedBrand]);

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <div className="bg-[#0A0A0A] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="text-[11px] text-[#FF6321] uppercase font-black tracking-[0.2em] block">STORE SHOWROOM</span>
            <h2 id="products-catalog-heading" className="text-3xl font-black text-white uppercase tracking-tighter italic">
              Featured Smartphones & Original Accessories
            </h2>
            <p className="text-white/60 text-xs uppercase tracking-wider font-medium mt-1">
              Top brands available at Lucknow&apos;s most competitive rates with 100% genuine guarantees.
            </p>
          </div>
          
          {/* Active Categories Tabs */}
          <div className="flex bg-[#111] p-1.5 rounded-xl border border-white/10 self-start">
            <button
              onClick={() => { setActiveCategory('all'); setSelectedBrand('all'); }}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#FF6321] text-black'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => { setActiveCategory('smartphone'); setSelectedBrand('all'); }}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                activeCategory === 'smartphone'
                  ? 'bg-[#FF6321] text-black'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Smartphones
            </button>
            <button
              onClick={() => { setActiveCategory('accessory'); setSelectedBrand('all'); }}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                activeCategory === 'accessory'
                  ? 'bg-[#FF6321] text-black'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Accessories
            </button>
          </div>
        </div>

        {/* Search, Filter, Actions Toolbar Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH CATALOG (e.g. ULTRA, CHARGER, 256GB)..."
              className="w-full bg-[#111] border border-white/10 rounded-xl pl-11 pr-4 py-3 placeholder-white/30 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-[#FF6321] transition"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-white hover:text-[#FF6321] bg-white/5 rounded-full p-0.5"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            )}
          </div>

          {/* Brand Filter Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-xs font-black text-white uppercase tracking-widest focus:outline-none focus:border-[#FF6321] transition cursor-pointer"
            >
              <option value="all" className="bg-[#111] text-white">ALL BRANDS</option>
              {brands.filter(b => b !== 'all').map(brand => (
                <option key={brand} value={brand} className="bg-[#111] text-white">{brand.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center justify-end">
            <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">
              Showing {filteredProducts.length} Premium Products
            </p>
          </div>
        </div>

        {/* Grid Lists */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const savings = product.originalPrice - product.price;
              const savingsPercent = Math.round((savings / product.originalPrice) * 100);
              const isAdded = savedProductsIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition duration-200 flex flex-col group"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-square overflow-hidden bg-[#1A1A1A] flex items-center justify-center border-b border-white/5">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full transform group-hover:scale-[1.03] transition duration-300"
                    />
                    
                    {/* Badge */}
                    {product.isPopular && (
                      <span className="absolute top-3.5 left-3.5 bg-[#FF6321] text-black font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                        🔥 Best Seller
                      </span>
                    )}

                    {savings > 0 && (
                      <span className="absolute top-3.5 right-3.5 bg-white text-black font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                        -{savingsPercent}% Off
                      </span>
                    )}
                  </div>

                  {/* Body Copy */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-black text-[#FF6321] uppercase tracking-widest block">
                        {product.brand}
                      </span>
                      <h3 className="font-extrabold text-base text-white italic leading-snug hover:text-[#FF6321] cursor-pointer transition" onClick={() => setSelectedProduct(product)}>
                        {product.name}
                      </h3>
                      
                      {/* Specs pills */}
                      <div className="flex flex-wrap gap-1 pt-1.5">
                        {product.specs.slice(0, 3).map((spec, i) => (
                          <span
                            key={i}
                            className="bg-black border border-white/5 text-[9px] text-white/50 px-2 py-0.5 rounded font-black uppercase tracking-wider"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing */}
                    <div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-xl font-black text-white font-mono">
                          {formatter.format(product.price)}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-white/40 line-through font-mono">
                            {formatter.format(product.originalPrice)}
                          </span>
                        )}
                      </div>
                      
                      {product.originalPrice > product.price && (
                        <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mt-1">
                          You Save {formatter.format(savings)}! (Best Rate 😜)
                        </p>
                      )}

                      {/* Stock availability */}
                      {product.stock <= 10 ? (
                        <p className="text-[10px] text-red-400 font-bold uppercase tracking-wider mt-1">
                          ⚠️ Only {product.stock} Units Left
                        </p>
                      ) : (
                        <p className="text-[10px] text-green-400 font-bold uppercase tracking-wider mt-1">
                          ✓ Ready for Store Pickup
                        </p>
                      )}
                    </div>

                    {/* Actions Row */}
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/5">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="w-full text-center border border-white/10 text-white hover:bg-white/5 font-black text-xs py-2.5 rounded-xl transition flex items-center justify-center space-x-1 uppercase tracking-wider"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Specs</span>
                      </button>

                      <button
                        onClick={() => onAddToCart(product)}
                        id={`btn-add-cart-${product.id}`}
                        className={`w-full text-center font-black text-xs py-2.5 rounded-xl transition flex items-center justify-center space-x-1 uppercase tracking-widest ${
                          isAdded
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-[#FF6321] text-black hover:bg-white'
                        }`}
                      >
                        {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
                        <span>{isAdded ? 'Held' : 'Reserve'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#111] border border-white/10 text-center py-16 px-4 rounded-3xl max-w-md mx-auto space-y-4">
            <Search className="w-12 h-12 text-white/20 mx-auto" />
            <h3 className="font-extrabold text-lg text-white uppercase tracking-tight">No Matching Items</h3>
            <p className="text-xs text-white/60 leading-normal">
              We couldn&apos;t find anything matching &ldquo;{searchQuery}&rdquo;. Try adjusting your filters or browsing other brands.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setSelectedBrand('all');
              }}
              className="bg-[#FF6321] text-black font-black text-xs px-5.5 py-3 rounded-xl uppercase tracking-widest hover:bg-white transition"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Spec Overview Sheets (Modal) */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-center justify-center p-4">
            <div className="relative bg-[#111] border border-white/15 max-w-xl w-full rounded-2xl overflow-hidden shadow-2xl animate-scaleUp">
              
              {/* Image banner details */}
              <div className="relative h-48 bg-neutral-900 text-white flex items-center justify-center p-6 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.95)), url(${selectedProduct.imageUrl})` }}>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 transition"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="text-center space-y-1.5">
                  <span className="text-[10px] uppercase font-black tracking-widest text-[#FF6321]">
                    {selectedProduct.brand} specifications
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white">{selectedProduct.name}</h3>
                  <p className="text-xs text-white font-black uppercase tracking-widest font-mono">Best Lucknow Rate: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] to-amber-400">{formatter.format(selectedProduct.price)}</span></p>
                </div>
              </div>

              {/* Form body specs */}
              <div className="p-6 space-y-5">
                <div className="space-y-2">
                  <h4 className="font-extrabold text-xs text-white uppercase tracking-widest border-b border-white/5 pb-2">About This Device</h4>
                  <p className="text-sm text-white/70 leading-relaxed uppercase tracking-wider font-semibold">{selectedProduct.description}</p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-extrabold text-xs text-white uppercase tracking-widest">Specifications Breakdown</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProduct.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center space-x-2 bg-black px-3.5 py-2.5 rounded-xl border border-white/5 text-xs text-white uppercase tracking-wider font-semibold">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FF6321]/10 border border-[#FF6321]/20 p-4 rounded-xl flex items-start space-x-3.5">
                  <ShieldCheck className="w-6 h-6 text-[#FF6321] shrink-0" />
                  <div>
                    <h5 className="font-black text-xs text-white uppercase tracking-wider">Store Pickup Terms</h5>
                    <p className="text-[11px] text-white/60 leading-normal uppercase tracking-wider mt-1 font-semibold">
                      We hold reserved devices for up to 48 hours. No upfront payment required; pay after verification at Kanpur Road showroom!
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-white/5">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="border border-white/10 text-white hover:bg-white/5 px-4.5 py-3 rounded-xl font-black text-xs uppercase tracking-wider"
                  >
                    Close Specifications
                  </button>
                  <button
                    onClick={() => {
                      onAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="bg-[#FF6321] text-black hover:bg-white px-5 py-3 rounded-xl font-black text-xs flex items-center space-x-1.5 uppercase tracking-widest"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Reserve Device Now</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
