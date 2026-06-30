/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, InsuranceContract } from '../types';
import { PTI_PRODUCTS, MOCK_CONTRACTS } from '../data';
// @ts-ignore
import corporateHealth3D from '../assets/images/corporate_health_3d_1782652670662.jpg';
import { 
  Briefcase, Search, Activity, ShieldCheck, Heart, Car, Home, 
  Settings, LogOut, FileText, Compass, DollarSign, TrendingUp, Users, ArrowRight, Download, CheckCircle, ExternalLink, HelpCircle
} from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  onLogout: () => void;
  onStartIssuance: (productId?: string) => void;
}

export default function Dashboard({ user, onLogout, onStartIssuance }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'contracts' | 'performance'>('products');
  
  // Contract search states
  const [searchQuery, setSearchQuery] = useState('');
  const [contractStatusFilter, setContractStatusFilter] = useState<'all' | 'Active' | 'Pending' | 'Expired'>('all');
  const [contracts, setContracts] = useState<InsuranceContract[]>(MOCK_CONTRACTS);
  const [selectedContract, setSelectedContract] = useState<InsuranceContract | null>(null);

  // Performance simulation states
  const [salesTimeframe, setSalesTimeframe] = useState<'month' | 'year'>('month');

  // Handle contract query
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    
    const filtered = MOCK_CONTRACTS.filter(c => {
      const matchesQuery = c.contractNumber.toLowerCase().includes(query) || 
                           c.buyerName.toLowerCase().includes(query) ||
                           c.packageName.toLowerCase().includes(query);
      const matchesStatus = contractStatusFilter === 'all' || c.status === contractStatusFilter;
      return matchesQuery && matchesStatus;
    });
    setContracts(filtered);
  };

  const getStatusBadge = (status: 'Active' | 'Pending' | 'Expired') => {
    switch (status) {
      case 'Active':
        return <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-200">Đang hiệu lực</span>;
      case 'Pending':
        return <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-lg border border-amber-200">Chờ duyệt phí</span>;
      case 'Expired':
        return <span className="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-lg border border-rose-200">Hết hiệu lực</span>;
    }
  };

  // Helper commission rates based on roles
  const getCommissionRate = () => {
    if (user.role === 'CA') return 0.15; // 15% thù lao
    if (user.role === 'ICA') return 0.20; // 20%
    return 0.10; // 10%
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Top Banner & Header */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 350 90" className="h-10 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Orange arc over 'pti' */}
            <path 
              d="M48 24 C72 10, 108 10, 128 24" 
              stroke="#F48220" 
              strokeWidth="4" 
              strokeLinecap="round" 
              fill="none" 
            />
            {/* "i" in orange */}
            <text 
              x="12" 
              y="68" 
              fill="#F48220" 
              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: '50px' }}
            >
              i
            </text>
            {/* "p" in dark blue */}
            <text 
              x="34" 
              y="68" 
              fill="#003580" 
              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '50px' }}
            >
              p
            </text>
            {/* Orange dot inside the "p" loop counter */}
            <circle cx="50" cy="52" r="6" fill="#F48220" />
            {/* "t" and "i" in dark blue */}
            <text 
              x="74" 
              y="68" 
              fill="#003580" 
              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '50px' }}
            >
              ti
            </text>
            {/* Vertical divider line */}
            <line 
              x1="148" 
              y1="22" 
              x2="148" 
              y2="70" 
              stroke="#003580" 
              strokeWidth="2.5" 
            />
            {/* "Premium" in bold dark blue */}
            <text 
              x="166" 
              y="65" 
              fill="#003580" 
              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800, fontSize: '44px', letterSpacing: '-0.02em' }}
            >
              Premium
            </text>
          </svg>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-slate-100/80 p-1 rounded-2xl border border-slate-200/50">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'products' ? 'bg-white text-pti-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Compass size={14} />
            Danh mục Sản phẩm
          </button>
          <button
            onClick={() => setActiveTab('contracts')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'contracts' ? 'bg-white text-pti-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText size={14} />
            Tra cứu Hợp đồng
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'performance' ? 'bg-white text-pti-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <TrendingUp size={14} />
            Hiệu quả Kinh doanh
          </button>
        </div>

        {/* User Info & Logout */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-bold text-slate-800">{user.fullName}</div>
            <div className="flex items-center gap-1.5 justify-end">
              <span className={`px-1.5 py-0.5 text-[9px] font-extrabold rounded ${
                user.role === 'CA' ? 'bg-amber-100 text-amber-800' :
                user.role === 'ICA' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
              }`}>
                {user.role}
              </span>
              <span className="text-[10px] font-semibold text-slate-400">{user.employeeCode}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-pti-blue-100 text-pti-blue-600 font-extrabold flex items-center justify-center border border-pti-blue-200">
            {user.fullName.split(' ').pop()?.substring(0, 2).toUpperCase() || 'US'}
          </div>
          <button
            onClick={onLogout}
            className="p-2.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-all"
            title="Đăng xuất"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
        
        {/* WELCOME BANNER */}
        <div className="bg-gradient-to-br from-[#02132d] via-[#0b2958] to-[#014e96] text-white rounded-[28px] p-6 md:p-8 shadow-xl relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="absolute top-0 right-0 w-[350px] h-full bg-cover opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, var(--color-pti-blue-600) 10%, transparent 10.01%)', backgroundSize: '16px 16px' }} />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-[#F48220]/10 blur-[40px]" />
          
          <div className="md:col-span-7 relative z-10 space-y-4">
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase rounded-full">
              Kính chào Cán bộ PTI • iPTI v2.0
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-display leading-tight">
              Định mức số hoá bảo hiểm con người của doanh nghiệp "PTI CARE"
            </h2>
            <p className="text-xs md:text-sm text-slate-200/95 font-medium leading-relaxed">
              Hỗ trợ Cán bộ Kinh doanh và Đại lý thực hiện khảo sát, phân tầng quyền lợi, thẩm định sức khỏe nhân sự eKYC, nhận chào giá tức thì và thanh toán qua QR bảo mật.
            </p>
            <div className="pt-2">
              <button
                onClick={onStartIssuance}
                className="bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs px-6 py-3.5 rounded-xl shadow-lg shadow-pti-blue-500/35 transition-all duration-200 flex items-center gap-2 group transform active:scale-95"
              >
                Cấp đơn PTICare Employee Benefit ngay
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end relative z-10">
            <div className="relative w-full max-w-[260px] md:max-w-[280px] aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 backdrop-blur-sm group/img">
              <img
                src={corporateHealth3D}
                alt="Bảo hiểm sức khỏe doanh nghiệp 3D"
                className="w-full h-full object-cover transform scale-100 group-hover/img:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* TAB 1: PRODUCT CATALOG */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            
            {/* Header products */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-800 tracking-tight font-display">Danh mục giải pháp số iPTI</h3>
                <p className="text-xs text-slate-500">Cung cấp đầy đủ các chương trình bảo hiểm của Tổng Công ty Cổ phần Bảo hiểm Bưu điện (PTI)</p>
              </div>
              
              {/* Category tags */}
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
                <span className="px-3 py-1.5 bg-pti-blue-600 text-white rounded-xl">Tất cả sản phẩm</span>
                <span className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl cursor-pointer transition-all">🏥 Sức khỏe & Con người</span>
                <span className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl cursor-pointer transition-all">🚗 Xe cơ giới</span>
                <span className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl cursor-pointer transition-all">🏢 Tài sản & Kỹ thuật</span>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PTI_PRODUCTS.map((prod) => (
                <div 
                  key={prod.id}
                  className="bg-white rounded-3xl border border-slate-100 hover:border-pti-blue-500/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
                >
                  {/* Card Banner Image with Glass Badge */}
                  <div className="h-44 overflow-hidden relative bg-slate-100">
                    <img 
                      src={prod.bannerImage} 
                      alt={prod.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 py-1 px-3 bg-white/90 backdrop-blur-md border border-white/50 text-[10px] font-extrabold text-slate-700 uppercase tracking-wider rounded-full">
                      {prod.category}
                    </div>
                    {prod.tag && (
                      <div className="absolute top-4 right-4 py-1 px-2.5 bg-pti-red-500 text-white text-[9px] font-bold rounded-lg uppercase shadow-sm">
                        {prod.tag}
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 text-3xl p-1.5 bg-white/95 rounded-2xl shadow-md">
                      {prod.icon3D}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-800 text-base leading-snug group-hover:text-pti-blue-600 transition-colors">
                        {prod.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-50">
                      <span className="text-[10px] text-slate-400 font-bold tracking-wide">
                        CẤP ĐƠN ONLINE • TRỰC TUYẾN
                      </span>
                      {prod.id === 'pticare-eb' || prod.id === 'pti-travel' || prod.id === 'pti-accident' ? (
                        <button
                          onClick={() => onStartIssuance(prod.id)}
                          className="px-4 py-2.5 bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center gap-1.5 cursor-pointer"
                        >
                          Cấp đơn ngay
                          <ArrowRight size={12} />
                        </button>
                      ) : (
                        <button
                          onClick={() => alert(`Sản phẩm '${prod.name}' đang được tối ưu hóa cho cổng iPTI. Bản thử nghiệm đang cập nhật dữ liệu.`)}
                          className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-pti-blue-600 text-xs font-bold rounded-xl transition-all border border-slate-200/60 flex items-center gap-1.5"
                        >
                          Bán sản phẩm
                          <ExternalLink size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CONTRACT LOOKUP */}
        {activeTab === 'contracts' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Search Box Panel */}
            <div className="lg:col-span-1 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
              <div>
                <h3 className="font-bold text-slate-800 text-lg tracking-tight flex items-center gap-2">
                  <Search size={18} className="text-pti-blue-600" />
                  Tra cứu Hợp đồng
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Tìm kiếm hồ sơ yêu cầu bảo hiểm của khách hàng trong hệ thống iPTI</p>
              </div>

              <form onSubmit={handleSearch} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Từ khóa tìm kiếm</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Số HĐ, Tên KH, Gói bảo hiểm..."
                      className="w-full bg-slate-50 border border-slate-200 focus:border-pti-blue-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Trạng thái hợp đồng</label>
                  <select
                    value={contractStatusFilter}
                    onChange={(e) => setContractStatusFilter(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-pti-blue-500 rounded-xl py-2.5 px-3 text-xs font-semibold outline-none transition-all"
                  >
                    <option value="all">-- Tất cả trạng thái --</option>
                    <option value="Active">Đang hiệu lực (Active)</option>
                    <option value="Pending">Chờ duyệt phí (Pending)</option>
                    <option value="Expired">Hết hiệu lực (Expired)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white font-bold text-xs py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <Search size={14} />
                  Tìm kiếm hồ sơ
                </button>
              </form>

              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-700 mb-2.5">💡 Gợi ý nhanh cho Cán bộ:</h4>
                <div className="space-y-2 text-[11px]">
                  <button 
                    onClick={() => { setSearchQuery('VTI'); setContractStatusFilter('all'); }}
                    className="block w-full text-left p-2 hover:bg-slate-50 border border-slate-100 rounded-xl text-slate-600 font-medium"
                  >
                    🔍 Công ty Cổ phần Công nghệ VTI
                  </button>
                  <button 
                    onClick={() => { setSearchQuery('PTI-CAR'); setContractStatusFilter('all'); }}
                    className="block w-full text-left p-2 hover:bg-slate-50 border border-slate-100 rounded-xl text-slate-600 font-medium"
                  >
                    🔍 Xe cơ giới tự nguyện (Tuấn Anh)
                  </button>
                </div>
              </div>
            </div>

            {/* Search Results list & detail view */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* List */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
                  <h4 className="font-bold text-slate-800 text-sm">Danh sách hợp đồng tìm thấy ({contracts.length})</h4>
                  <span className="text-[10px] font-bold text-slate-400">Cập nhật: Mới nhất</span>
                </div>

                {contracts.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs">
                    Không tìm thấy hợp đồng nào trùng khớp với từ khóa của bạn. Vui lòng thử lại.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="text-[10px] text-slate-400 uppercase tracking-wider border-b border-slate-100 bg-slate-50/50">
                          <th className="py-2.5 px-3">Số hợp đồng</th>
                          <th className="py-2.5 px-3">Khách hàng</th>
                          <th className="py-2.5 px-3">Sản phẩm</th>
                          <th className="py-2.5 px-3 text-right">Phí bảo hiểm</th>
                          <th className="py-2.5 px-3 text-center">Trạng thái</th>
                          <th className="py-2.5 px-3"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {contracts.map((con) => (
                          <tr key={con.contractNumber} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3 px-3 font-bold text-slate-800">{con.contractNumber}</td>
                            <td className="py-3 px-3 font-semibold text-slate-700">{con.buyerName}</td>
                            <td className="py-3 px-3 text-slate-500">{con.packageName}</td>
                            <td className="py-3 px-3 font-bold text-slate-800 text-right">
                              {con.totalPremium.toLocaleString('vi-VN')} đ
                            </td>
                            <td className="py-3 px-3 text-center">{getStatusBadge(con.status)}</td>
                            <td className="py-3 px-3 text-right">
                              <button
                                onClick={() => setSelectedContract(con)}
                                className="px-3 py-1.5 bg-pti-blue-50 hover:bg-pti-blue-100 text-pti-blue-600 font-bold rounded-lg text-[10px] transition-all"
                              >
                                Xem chi tiết
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Selected Contract Details Modal/Panel */}
              {selectedContract && (
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md space-y-4 animate-in slide-in-from-bottom duration-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-pti-blue-600 tracking-widest uppercase">Chi tiết Hợp đồng Điện tử</span>
                      <h4 className="text-base font-black text-slate-800">{selectedContract.contractNumber}</h4>
                    </div>
                    <button 
                      onClick={() => setSelectedContract(null)}
                      className="text-slate-400 hover:text-slate-600 font-bold text-xs"
                    >
                      Đóng lại
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                    <div className="space-y-1.5">
                      <div className="text-slate-400">Bên mua bảo hiểm:</div>
                      <div className="font-bold text-slate-800">{selectedContract.buyerName}</div>
                      <div className="text-slate-400">Gói sản phẩm:</div>
                      <div className="font-bold text-slate-800">{selectedContract.packageName}</div>
                      <div className="text-slate-400">Số lượng nhân sự được bảo vệ:</div>
                      <div className="font-bold text-slate-800">{selectedContract.employeeCount} nhân viên</div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-slate-400">Ngày hiệu lực:</div>
                      <div className="font-bold text-slate-800">{selectedContract.startDate}</div>
                      <div className="text-slate-400">Ngày hết hạn:</div>
                      <div className="font-bold text-slate-800">{selectedContract.endDate}</div>
                      <div className="text-slate-400">Tổng phí bảo hiểm thanh toán:</div>
                      <div className="font-bold text-pti-red-500 text-sm">
                        {selectedContract.totalPremium.toLocaleString('vi-VN')} đ
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle size={12} className="text-emerald-500" />
                      Chứng nhận số hóa an toàn bởi PTI BlockChain
                    </span>
                    <button
                      onClick={() => alert(`Đã tải bộ Hợp đồng điện tử & Hóa đơn VAT điện tử của hợp đồng ${selectedContract.contractNumber} về máy thiết bị của bạn.`)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
                    >
                      <Download size={14} />
                      Tải chứng nhận (PDF)
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* TAB 3: SALES PERFORMANCE */}
        {activeTab === 'performance' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight font-display">Báo cáo doanh thu & thù lao cán bộ</h3>
                <p className="text-xs text-slate-500">Giám sát tổng doanh thu doanh nghiệp, chiết khấu và thù lao thực lĩnh</p>
              </div>
              <div className="flex bg-slate-200 p-0.5 rounded-xl text-[10px] font-bold">
                <button
                  onClick={() => setSalesTimeframe('month')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${salesTimeframe === 'month' ? 'bg-white text-slate-800' : 'text-slate-500'}`}
                >
                  Tháng này
                </button>
                <button
                  onClick={() => setSalesTimeframe('year')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${salesTimeframe === 'year' ? 'bg-white text-slate-800' : 'text-slate-500'}`}
                >
                  Cả năm 2026
                </button>
              </div>
            </div>

            {/* Performance Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                <div className="text-slate-400 text-xs font-bold tracking-wide flex items-center justify-between">
                  TỔNG DOANH THU (KH)
                  <DollarSign size={16} className="text-pti-blue-500" />
                </div>
                <div className="text-2xl font-black text-slate-800">
                  {salesTimeframe === 'month' ? '490,400,000 đ' : '2,154,800,000 đ'}
                </div>
                <div className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <TrendingUp size={12} />
                  +18.4% so với kì trước
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                <div className="text-slate-400 text-xs font-bold tracking-wide flex items-center justify-between">
                  THÙ LAO / HOA HỒNG ({getCommissionRate() * 100}%)
                  <TrendingUp size={16} className="text-emerald-500" />
                </div>
                <div className="text-2xl font-black text-emerald-600">
                  {salesTimeframe === 'month' ? `${(490400000 * getCommissionRate()).toLocaleString('vi-VN')} đ` : `${(2154800000 * getCommissionRate()).toLocaleString('vi-VN')} đ`}
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Tự động hạch toán vào tài khoản cán bộ
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                <div className="text-slate-400 text-xs font-bold tracking-wide flex items-center justify-between">
                  HỒ SƠ ĐÃ CẤP ĐƠN
                  <CheckCircle size={16} className="text-pti-red-500" />
                </div>
                <div className="text-2xl font-black text-slate-800">
                  {salesTimeframe === 'month' ? '4 Đơn' : '19 Đơn'}
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Tất cả hồ sơ điện tử e-signed
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                <div className="text-slate-400 text-xs font-bold tracking-wide flex items-center justify-between">
                  NHÂN SỰ ĐƯỢC BẢO VỆ
                  <Users size={16} className="text-purple-500" />
                </div>
                <div className="text-2xl font-black text-slate-800">
                  {salesTimeframe === 'month' ? '77 Cán bộ' : '345 Cán bộ'}
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Hợp đồng phúc lợi Employee Benefit
                </div>
              </div>

            </div>

            {/* Commission and Role Breakdown */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="md:col-span-2 space-y-4">
                <h4 className="font-bold text-slate-800 text-sm">Chính sách Thù lao người bán iPTI Premium</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className={`p-4 rounded-2xl border ${user.role === 'CA' ? 'border-amber-500 bg-amber-50/20' : 'border-slate-100'}`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">CA (Cán bộ PTI)</div>
                    <div className="text-lg font-black text-slate-800">15.0%</div>
                    <div className="text-[10px] text-slate-500 mt-1">Định mức chi phí nội bộ quy đổi</div>
                  </div>
                  <div className={`p-4 rounded-2xl border ${user.role === 'ICA' ? 'border-blue-500 bg-blue-50/20' : 'border-slate-100'}`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">ICA (Đại lý)</div>
                    <div className="text-lg font-black text-slate-800">20.0%</div>
                    <div className="text-[10px] text-slate-500 mt-1">Hợp đồng đại lý tổ chức chính thức</div>
                  </div>
                  <div className={`p-4 rounded-2xl border ${user.role === 'CR' ? 'border-green-500 bg-green-50/20' : 'border-slate-100'}`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">CR (Cộng tác viên)</div>
                    <div className="text-lg font-black text-slate-800">10.0%</div>
                    <div className="text-[10px] text-slate-500 mt-1">Cộng tác viên khai thác cá nhân</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <HelpCircle size={14} className="text-pti-blue-600" />
                    Hỗ trợ tính thù lao iPTI:
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                    Mức thù lao thực tế dựa trên vai trò lúc đăng nhập hạch toán tự động sau khi đối soát thành công qua mã định danh QR trên hệ thống cấp đơn.
                  </p>
                </div>
                <div className="text-right text-[10px] font-bold text-pti-blue-600 cursor-pointer hover:underline mt-2">
                  Xem chi tiết quy chế & thù lao năm 2026 →
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 mt-auto py-6 text-center text-xs text-slate-400 font-medium">
        © 2026 Tổng Công ty Cổ phần Bảo hiểm Bưu điện (PTI) • Phát triển bởi iPTI Lab • Bảo mật thông tin đa chiều ISO 27001
      </footer>

    </div>
  );
}
