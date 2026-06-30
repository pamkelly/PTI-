/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import { 
  Shield, 
  Fingerprint, 
  Scan, 
  AlertCircle, 
  Camera, 
  User, 
  Phone, 
  Lock, 
  X, 
  ArrowRight, 
  CheckCircle2,
  MapPin,
  PhoneCall,
  Mail
} from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (profile: UserProfile) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  // Authentication modals
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showBiometricModal, setShowBiometricModal] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  // Login form state
  const [activeTab, setActiveTab] = useState<'phone' | 'username'>('phone');
  const [phone, setPhone] = useState('0912345678');
  const [username, setUsername] = useState('pti_agent_01');
  const [password, setPassword] = useState('123456');
  const [rememberMe, setRememberMe] = useState(true);
  
  // Cleanly integrated distribution gateway role selector (Cổng truy cập)
  const [selectedRole, setSelectedRole] = useState<UserRole>('CA');
  const [errorMsg, setErrorMsg] = useState('');

  // eKYC Registration states
  const [regPhone, setRegPhone] = useState('');
  const [cccdImage, setCccdImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<{ name: string; idNum: string } | null>(null);

  // Default profiles based on role selected
  const getProfileForRole = (role: UserRole): UserProfile => {
    switch (role) {
      case 'CA':
        return {
          username: username || 'ca_tranthidai',
          fullName: 'Trần Đại Ngọc',
          role: 'CA',
          employeeCode: 'CA-HN-2026-0812',
          branch: 'Bưu điện Hà Nội - Ban KH Doanh nghiệp 1',
          phone: phone || '0912345678',
          email: 'daingoctran.pti@gmail.com',
          avatarUrl: ''
        };
      case 'ICA':
        return {
          username: username || 'ica_vietinbank',
          fullName: 'Công ty Cổ phần Đại lý VietinBank',
          role: 'ICA',
          employeeCode: 'ICA-HN-2025-9941',
          branch: 'Chi nhánh Hà Nội Tây',
          phone: phone || '0901239876',
          email: 'daily.vietinbank@pti.com.vn',
          avatarUrl: ''
        };
      case 'CR':
        return {
          username: username || 'cr_nguyenvanb',
          fullName: 'Nguyễn Văn Bình',
          role: 'CR',
          employeeCode: 'CR-HP-2026-3304',
          branch: 'Văn phòng Đại diện Hải Phòng',
          phone: phone || '0987654321',
          email: 'binhnguyen.cr@pti.com.vn',
          avatarUrl: ''
        };
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (activeTab === 'phone' && !phone) {
      setErrorMsg('Vui lòng nhập số điện thoại');
      return;
    }
    if (activeTab === 'username' && !username) {
      setErrorMsg('Vui lòng nhập tên đăng nhập');
      return;
    }
    if (!password) {
      setErrorMsg('Vui lòng nhập mật khẩu');
      return;
    }

    // Success! Log in with the selected role profile
    const profile = getProfileForRole(selectedRole);
    onLoginSuccess(profile);
  };

  const handleBiometricLogin = () => {
    setShowBiometricModal(true);
  };

  const executeBiometricAuth = () => {
    setShowBiometricModal(false);
    const profile = getProfileForRole(selectedRole);
    onLoginSuccess(profile);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setCccdImage(reader.result as string);
        startOCRScanning();
      };
      reader.readAsDataURL(file);
    }
  };

  const startOCRScanning = () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanResult(null);
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanResult({
            name: 'HOÀNG VIỆT ĐỨC',
            idNum: '037096001254'
          });
          return 100;
        }
        return prev + 20;
      });
    }, 250);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regPhone) {
      alert('Vui lòng nhập số điện thoại đăng ký');
      return;
    }
    if (!scanResult) {
      alert('Vui lòng chụp và xác minh Căn cước công dân (CCCD)');
      return;
    }

    alert(`Đăng ký tài khoản thành công cho cán bộ ${scanResult.name}!\nBây giờ bạn có thể đăng nhập bằng Số điện thoại.`);
    setPhone(regPhone);
    setShowRegisterModal(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-pti-blue-500 selection:text-white flex flex-col md:flex-row">
      
      {/* LEFT PANEL: BRAND BANNER & ILLUSTRATION */}
      <div className="hidden md:flex md:w-1/2 lg:w-[46%] xl:w-[42%] bg-gradient-to-br from-[#002864] via-[#003580] to-[#004b93] text-white p-8 lg:p-12 flex-col justify-between relative overflow-hidden shrink-0 border-r border-slate-200">
        {/* Glowing atmospheric gradient decor */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        {/* Brand Header */}
        <div className="z-10 flex items-center gap-2">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 px-4 border border-white/15">
            <svg viewBox="0 0 350 90" className="h-8 w-auto filter brightness-0 invert" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M48 24 C72 10, 108 10, 128 24" stroke="#FFF" strokeWidth="4" strokeLinecap="round" fill="none" />
              <text x="12" y="68" fill="#FFF" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: '50px' }}>i</text>
              <text x="34" y="68" fill="#FFF" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '50px' }}>p</text>
              <circle cx="50" cy="52" r="6" fill="#FFF" />
              <text x="74" y="68" fill="#FFF" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '50px' }}>ti</text>
              <line x1="148" y1="22" x2="148" y2="70" stroke="#FFF" strokeWidth="2.5" />
              <text x="166" y="65" fill="#FFF" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800, fontSize: '44px', letterSpacing: '-0.02em' }}>Premium</text>
            </svg>
          </div>
        </div>

        {/* Brand Main Message & Illustration */}
        <div className="z-10 space-y-6 my-auto pt-6 pb-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-white/80 text-[10px] font-black uppercase tracking-wider border border-white/10">
              ⚡ Hệ thống cấp đơn số hóa 2026
            </span>
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black text-white leading-tight font-display tracking-tight">
              Bảo vệ doanh nghiệp <br />
              <span className="text-orange-400">An tâm phát triển</span>
            </h1>
            <p className="text-xs lg:text-sm text-slate-200 font-medium leading-relaxed max-w-lg">
              Cổng số hóa cấp đơn và quản trị bảo hiểm nhóm tối ưu quyền lợi. Đơn giản hóa thủ tục eKYC, import danh sách nhân sự siêu tốc và xử lý bồi thường trực tuyến ưu việt dành cho Doanh nghiệp, Đại lý Tổ chức (ICA) & Cộng tác viên (CR).
            </p>
          </div>

          {/* Elegant Illustration Card */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000" 
              alt="Bảo vệ doanh nghiệp an tâm phát triển" 
              className="w-full h-48 lg:h-56 object-cover transform group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
              <div className="text-left">
                <span className="text-[10px] bg-orange-500 text-white font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Giải pháp toàn diện
                </span>
                <p className="text-xs text-white font-bold mt-1">Đồng hành cùng hàng ngàn doanh nghiệp Việt Nam bảo vệ nguồn nhân lực vàng</p>
              </div>
            </div>
          </div>
        </div>

        {/* Foot Stats indicators */}
        <div className="z-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
          <div>
            <span className="block text-xl lg:text-2xl font-extrabold text-white">15 Triệu+</span>
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Khách hàng tin dùng</span>
          </div>
          <div>
            <span className="block text-xl lg:text-2xl font-extrabold text-white">2,500+</span>
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Đại lý & Đối tác</span>
          </div>
          <div>
            <span className="block text-xl lg:text-2xl font-extrabold text-white">100%</span>
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Cấp đơn Online</span>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: DIRECT EMBEDDED LOGIN FORM */}
      <div className="flex-1 bg-slate-50 flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-y-auto min-h-screen">
        <div className="w-full max-w-[460px] bg-white rounded-[32px] shadow-2xl p-6 sm:p-8 md:p-10 border border-slate-200/80 text-left relative animate-in fade-in zoom-in-95 duration-300">
          
          {/* Logo header for mobile view (where left panel is hidden) */}
          <div className="text-center mb-6">
            <div className="md:hidden flex justify-center mb-4">
              <svg viewBox="0 0 350 90" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M48 24 C72 10, 108 10, 128 24" stroke="#F48220" strokeWidth="4" strokeLinecap="round" fill="none" />
                <text x="12" y="68" fill="#F48220" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: '50px' }}>i</text>
                <text x="34" y="68" fill="#003580" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '50px' }}>p</text>
                <circle cx="50" cy="52" r="6" fill="#F48220" />
                <text x="74" y="68" fill="#003580" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 900, fontSize: '50px' }}>ti</text>
                <line x1="148" y1="22" x2="148" y2="70" stroke="#003580" strokeWidth="2.5" />
                <text x="166" y="65" fill="#003580" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 800, fontSize: '44px', letterSpacing: '-0.02em' }}>Premium</text>
              </svg>
            </div>
            
            {/* Mobile title banner display */}
            <div className="md:hidden block mb-4 p-3 bg-gradient-to-r from-pti-blue-50 to-indigo-50/50 rounded-2xl border border-pti-blue-100 text-center">
              <span className="text-[10px] text-pti-blue-700 font-extrabold uppercase tracking-widest block">PTI PREMIUM</span>
              <p className="text-xs text-slate-700 font-bold mt-0.5">Bảo vệ doanh nghiệp - An tâm phát triển</p>
            </div>

            <h1 className="text-2xl font-black text-pti-dark-900 tracking-tight font-display">Đăng nhập Hệ thống</h1>
            <p className="text-xs text-slate-400 font-semibold mt-1">Cổng số hóa Cấp đơn & Quản trị Bảo hiểm doanh nghiệp iPTI</p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-xs font-semibold flex items-center gap-2">
              <AlertCircle size={16} />
              {errorMsg}
            </div>
          )}

          {/* LOGIN PANEL FORM */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            {/* Login Method Tab */}
            <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/50">
              <button
                type="button"
                onClick={() => setActiveTab('phone')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'phone'
                    ? 'bg-white text-pti-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Phone size={13} />
                Số điện thoại
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('username')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'username'
                    ? 'bg-white text-pti-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <User size={13} />
                Tên đăng nhập
              </button>
            </div>

            {/* Dynamic Credential Input fields */}
            {activeTab === 'phone' ? (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Số điện thoại</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="tel"
                    id="login-phone-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Nhập số điện thoại..."
                    className="w-full bg-white border border-slate-200 focus:border-pti-blue-500 focus:ring-2 focus:ring-pti-blue-500/10 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold outline-none transition-all"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Tên đăng nhập</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    id="login-username-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Nhập tên đăng nhập..."
                    className="w-full bg-white border border-slate-200 focus:border-pti-blue-500 focus:ring-2 focus:ring-pti-blue-500/10 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold outline-none transition-all"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Mật khẩu</label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-[11px] font-bold text-pti-blue-600 hover:text-pti-blue-700 cursor-pointer"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  id="login-password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 focus:border-pti-blue-500 focus:ring-2 focus:ring-pti-blue-500/10 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold outline-none transition-all"
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-600 font-semibold cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-pti-blue-600 focus:ring-pti-blue-500 border-slate-300 cursor-pointer"
                />
                Ghi nhớ đăng nhập
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              id="btn-login-submit"
              className="w-full bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md shadow-blue-500/15 transition-all duration-150 active:scale-95 cursor-pointer mt-2"
            >
              Đăng nhập Cổng iPTI
            </button>

            <div className="text-center text-xs font-semibold text-slate-500 mt-6 pt-4 border-t border-slate-100">
              Chưa có tài khoản cộng tác?{' '}
              <button
                type="button"
                onClick={() => {
                  setShowRegisterModal(true);
                }}
                className="text-pti-blue-600 hover:text-pti-blue-700 font-extrabold underline cursor-pointer"
              >
                Đăng ký Đại lý eKYC ngay
              </button>
            </div>

          </form>

        </div>
      </div>

      {/* 2. EKYC REGISTRATION MODAL */}
      {showRegisterModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowRegisterModal(false)} />
          <div className="bg-white rounded-[32px] border border-slate-200 p-8 w-full max-w-[480px] text-left shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            
            <button 
              type="button" 
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-black text-pti-dark-900 mb-2 flex items-center gap-2 font-display">
              <Shield size={22} className="text-pti-red-500" />
              Đăng ký Đại lý & CTV Mới
            </h2>
            <p className="text-xs text-slate-500 mb-6 font-medium">Hệ thống áp dụng định danh eKYC điện tử để khởi tạo mã số khai thác viên tự động trong 30 giây.</p>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Số điện thoại liên hệ chính</label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="Nhập số điện thoại đăng ký chính chủ..."
                  className="w-full bg-white border border-slate-200 focus:border-pti-blue-500 focus:ring-2 focus:ring-pti-blue-500/10 rounded-2xl py-3 px-4 text-xs font-bold outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Hình chụp CCCD / Hộ chiếu (Mặt trước)</label>
                
                {!cccdImage ? (
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-pti-blue-500 bg-slate-50 hover:bg-pti-blue-50/10 rounded-2xl p-6 cursor-pointer transition-all">
                    <div className="p-3 bg-white shadow-sm rounded-full text-pti-blue-500 mb-2">
                      <Camera size={20} />
                    </div>
                    <span className="text-xs font-bold text-slate-700">Tải ảnh hoặc Chụp CCCD</span>
                    <span className="text-[10px] text-slate-400 mt-1">Đảm bảo ảnh rõ nét, không bị lóa sáng</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                ) : (
                  <div className="relative border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 p-2">
                    <img src={cccdImage} alt="CCCD Preview" className="w-full h-40 object-cover rounded-xl" referrerPolicy="no-referrer" />
                    <button
                      type="button"
                      onClick={() => setCccdImage(null)}
                      className="absolute top-4 right-4 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 shadow-md text-xs font-bold"
                    >
                      Xóa
                    </button>
                  </div>
                )}
              </div>

              {isScanning && (
                <div className="p-4 bg-pti-blue-50 rounded-2xl border border-pti-blue-100">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-pti-blue-700 flex items-center gap-1.5">
                      <Scan className="animate-spin text-pti-blue-600" size={14} />
                      Đang phân tích thông tin OCR Căn cước...
                    </span>
                    <span className="text-xs font-bold text-pti-blue-700">{scanProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-pti-blue-600 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }} />
                  </div>
                </div>
              )}

              {scanResult && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-1 text-xs">
                  <div className="text-emerald-700 font-extrabold flex items-center gap-1.5">
                    <CheckCircle2 size={14} /> Trích xuất dữ liệu eKYC thành công
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-2 border-t border-emerald-100/50">
                    <div>Cán bộ/Đại lý:</div>
                    <div className="font-extrabold text-slate-800">{scanResult.name}</div>
                    <div>Mã số định danh:</div>
                    <div className="font-extrabold text-slate-800">{scanResult.idNum}</div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3.5 rounded-2xl transition-all cursor-pointer"
                >
                  Quay lại
                </button>
                <button
                  type="submit"
                  disabled={isScanning}
                  className="flex-1 bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition-all cursor-pointer"
                >
                  Đăng ký iPTI
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* 3. BIOMETRIC AUTH MODAL */}
      {showBiometricModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowBiometricModal(false)} />
          <div className="bg-white rounded-[28px] border border-slate-200 p-8 w-full max-w-[340px] text-center shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-pti-blue-50 flex items-center justify-center mx-auto mb-4">
              <Fingerprint className="text-pti-blue-600 animate-pulse" size={36} />
            </div>
            <h3 className="text-lg font-black text-slate-800 font-display">Xác thực iPTI Bio</h3>
            <p className="text-xs text-slate-500 mt-1 mb-6 font-medium">Sử dụng sinh trắc học (vân tay hoặc FaceID) đã liên kết trên thiết bị của bạn.</p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={executeBiometricAuth}
                className="bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-xl font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                Quét Sinh Trắc Học
              </button>
              <button
                type="button"
                onClick={() => setShowBiometricModal(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 py-3.5 rounded-xl font-bold text-xs cursor-pointer"
              >
                Nhập mật khẩu thay thế
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowForgotModal(false)} />
          <div className="bg-white rounded-[24px] border border-slate-200 p-6 w-full max-w-[380px] text-center shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-black text-slate-800 mb-2 font-display">Khôi phục Mật khẩu</h3>
            <p className="text-xs text-slate-500 mb-4 font-medium">Vui lòng nhập số điện thoại hoặc email đã đăng ký. Hệ thống sẽ gửi mã OTP xác nhận.</p>
            <input
              type="text"
              placeholder="Nhập SĐT hoặc Email khôi phục..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-xs font-bold mb-4 outline-none focus:border-pti-blue-500"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-2.5 rounded-xl font-bold text-xs cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={() => {
                  alert('Mã OTP khôi phục mật khẩu đã được gửi đi thành công.');
                  setShowForgotModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer"
              >
                Gửi mã xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
