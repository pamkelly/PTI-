import { InsurancePackage, EmployeeInsured, InsuranceContract } from './types';

export const INSURANCE_PACKAGES: InsurancePackage[] = [
  {
    id: 'dong',
    name: '🥉 Gói Đồng',
    levelLabel: 'Nhân viên phổ thông',
    price: 3500000,
    inpatientLimit: 30,
    outpatientLimit: 5,
    maternityLimit: 8,
    dentalLimit: 2,
    accidentLimit: 50,
    color: 'text-amber-700',
    borderColor: 'border-amber-200 hover:border-amber-400',
    bgSelected: 'bg-amber-50/50 border-amber-500'
  },
  {
    id: 'bac',
    name: '🥈 Gói Bạc',
    levelLabel: 'Nhân viên chính thức',
    price: 6500000,
    inpatientLimit: 60,
    outpatientLimit: 10,
    maternityLimit: 15,
    dentalLimit: 4,
    accidentLimit: 100,
    color: 'text-slate-400',
    borderColor: 'border-slate-200 hover:border-slate-400',
    bgSelected: 'bg-slate-50/50 border-slate-500'
  },
  {
    id: 'vang',
    name: '🥇 Gói Vàng',
    levelLabel: 'Trưởng nhóm / Quản lý',
    price: 12000000,
    inpatientLimit: 120,
    outpatientLimit: 20,
    maternityLimit: 25,
    dentalLimit: 6,
    accidentLimit: 200,
    color: 'text-yellow-500',
    borderColor: 'border-yellow-200 hover:border-yellow-400',
    bgSelected: 'bg-yellow-50/40 border-yellow-500'
  },
  {
    id: 'kimcuong',
    name: '💎 Gói Kim Cương',
    levelLabel: 'Ban Giám đốc / C-Level',
    price: 25000000,
    inpatientLimit: 300,
    outpatientLimit: 50,
    maternityLimit: 40,
    dentalLimit: 10,
    accidentLimit: 500,
    color: 'text-cyan-500',
    borderColor: 'border-cyan-200 hover:border-cyan-400',
    bgSelected: 'bg-cyan-50/40 border-cyan-500'
  }
];

export const INITIAL_EMPLOYEES: EmployeeInsured[] = [
  {
    id: 'EMP001',
    fullName: 'Nguyễn Văn Hùng',
    idNumber: '001095012345',
    dob: '1995-04-12',
    gender: 'Nam',
    role: 'Nhân viên chính thức',
    packageId: 'bac',
    status: 'KH tái tục',
    healthDeclared: true,
    hasUnderlyingDisease: false,
    hasHospitalized12Months: false,
    hasSpecialTreatment: false,
    diseaseDetail: ''
  },
  {
    id: 'EMP002',
    fullName: 'Lê Thị Mai',
    idNumber: '038198004567',
    dob: '1998-08-25',
    gender: 'Nữ',
    role: 'Nhân viên chính thức',
    packageId: 'bac',
    status: 'KH tái tục',
    healthDeclared: true,
    hasUnderlyingDisease: false,
    hasHospitalized12Months: false,
    hasSpecialTreatment: false,
    diseaseDetail: ''
  },
  {
    id: 'EMP003',
    fullName: 'Trần Minh Quang',
    idNumber: '001089007890',
    dob: '1989-11-03',
    gender: 'Nam',
    role: 'Trưởng phòng Kỹ thuật',
    packageId: 'vang',
    status: 'KH tái tục không liên tục',
    healthDeclared: false,
    hasUnderlyingDisease: null,
    hasHospitalized12Months: null,
    hasSpecialTreatment: null,
    diseaseDetail: ''
  },
  {
    id: 'EMP004',
    fullName: 'Phạm Thanh Thảo',
    idNumber: '079192003456',
    dob: '1992-06-15',
    gender: 'Nữ',
    role: 'Nhân viên chính thức',
    packageId: 'dong',
    status: 'KH mới',
    healthDeclared: false,
    hasUnderlyingDisease: null,
    hasHospitalized12Months: null,
    hasSpecialTreatment: null,
    diseaseDetail: ''
  },
  {
    id: 'EMP005',
    fullName: 'Hoàng Quốc Trung',
    idNumber: '001078009876',
    dob: '1978-01-20',
    gender: 'Nam',
    role: 'Giám đốc Điều hành',
    packageId: 'kimcuong',
    status: 'KH tái tục',
    healthDeclared: true,
    hasUnderlyingDisease: false,
    hasHospitalized12Months: false,
    hasSpecialTreatment: false,
    diseaseDetail: ''
  }
];

export const MOCK_CONTRACTS: InsuranceContract[] = [
  {
    contractNumber: 'PTI-EB-2026-90812',
    buyerName: 'Công ty Cổ phần Công nghệ VTI',
    packageName: 'PTICare EB – Nâng cao (Vàng/Bạc)',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    totalPremium: 345000000,
    status: 'Active',
    employeeCount: 45
  },
  {
    contractNumber: 'PTI-CAR-2026-12543',
    buyerName: 'Nguyễn Trần Tuấn Anh',
    packageName: 'Bảo hiểm Xe cơ giới Tự nguyện',
    startDate: '2026-03-15',
    endDate: '2027-03-14',
    totalPremium: 12500000,
    status: 'Active',
    employeeCount: 1
  },
  {
    contractNumber: 'PTI-HOME-2025-00432',
    buyerName: 'Lê Hoàng Hải',
    packageName: 'Bảo hiểm Nhà tư nhân Toàn diện',
    startDate: '2025-06-10',
    endDate: '2026-06-09',
    totalPremium: 4200000,
    status: 'Expired',
    employeeCount: 1
  },
  {
    contractNumber: 'PTI-EB-2026-44561',
    buyerName: 'Công ty TNHH Dệt may Phú Cường',
    packageName: 'PTICare EB – Tiêu chuẩn (Đồng)',
    startDate: '2026-07-01',
    endDate: '2027-06-30',
    totalPremium: 154000000,
    status: 'Pending',
    employeeCount: 30
  }
];

export interface ProductDetail {
  id: string;
  name: string;
  category: string;
  description: string;
  icon3D: string; // Emojis used in 3D-like styling
  tag?: string;
  highlightColor: string;
  bannerImage: string;
}

export const PTI_PRODUCTS: ProductDetail[] = [
  {
    id: 'pticare-eb',
    name: 'Bảo hiểm nhóm con người PTI CARE',
    category: 'PTI Health',
    description: 'Giải pháp bảo hiểm con người toàn diện cho nhân viên doanh nghiệp. Phân tầng quyền lợi linh hoạt , bồi thường trực tuyến siêu tốc',
    icon3D: '🏥',
    tag: 'Sản phẩm mới',
    highlightColor: 'from-blue-500 to-indigo-600',
    bannerImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-health-individual',
    name: 'Bảo hiểm Sức khỏe Cá nhân (PTICare)',
    category: 'PTI Health',
    description: 'Chăm sóc sức khỏe y tế chất lượng cao cho bản thân và gia đình. Bảo lãnh viện phí tại hơn 300 bệnh viện uy tín cả nước.',
    icon3D: '💖',
    highlightColor: 'from-rose-400 to-pink-600',
    bannerImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-motor',
    name: 'Bảo hiểm Xe cơ giới (PTI Auto)',
    category: 'Bảo hiểm Xe',
    description: 'Bảo vệ toàn diện cho chiếc xe của bạn trước mọi rủi ro tai nạn, mất trộm hoặc hư hỏng. Cứu hộ giao thông 24/7 hoàn toàn miễn phí.',
    icon3D: '🚗',
    tag: 'Bán chạy',
    highlightColor: 'from-blue-600 to-cyan-500',
    bannerImage: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-home',
    name: 'Bảo hiểm Nhà tư nhân',
    category: 'Bảo hiểm Tài sản',
    description: 'An tâm tuyệt đối trước các rủi ro hỏa hoạn, giông bão, ngập lụt, trộm cắp đối với ngôi nhà thân yêu của bạn.',
    icon3D: '🏡',
    highlightColor: 'from-emerald-500 to-teal-600',
    bannerImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-property',
    name: 'Nhóm Bảo hiểm Tài sản và Kỹ thuật',
    category: 'PTI Commercial',
    description: 'Hỗ trợ doanh nghiệp bảo vệ máy móc thiết bị, công trình xây dựng lắp đặt và hàng hóa vận chuyển.',
    icon3D: '⚙️',
    highlightColor: 'from-purple-500 to-indigo-700',
    bannerImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-commercial',
    name: 'Bảo hiểm Doanh nghiệp (PTI Commercial)',
    category: 'PTI Commercial',
    description: 'Bảo hiểm trách nhiệm công cộng, trách nhiệm sản phẩm, bảo hiểm gián đoạn kinh doanh dành cho doanh nghiệp mọi quy mô.',
    icon3D: '🏢',
    highlightColor: 'from-amber-500 to-orange-600',
    bannerImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-travel',
    name: 'Bảo hiểm Du lịch Quốc tế & Nội địa',
    category: 'Bảo hiểm Con người',
    description: 'Bạn đồng hành tin cậy trên mọi chuyến đi. Chi trả chi phí y tế khẩn cấp, hủy/hoãn chuyến bay và thất lạc hành lý.',
    icon3D: '✈️',
    highlightColor: 'from-sky-400 to-blue-500',
    bannerImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-accident',
    name: 'Bảo hiểm Tai nạn con người 24/24',
    category: 'Bảo hiểm Con người',
    description: 'Bảo vệ tài chính trước các rủi ro tai nạn trong đời sống sinh hoạt, lao động hằng ngày với mức phí siêu tiết kiệm.',
    icon3D: '👷',
    highlightColor: 'from-red-500 to-rose-600',
    bannerImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pti-household',
    name: 'Bảo hiểm An sinh Hộ gia đình',
    category: 'Bảo hiểm Con người',
    description: 'Gói giải pháp kép kết hợp bảo hiểm tai nạn cho các thành viên trong nhà cùng bảo vệ tài sản nhà ở trong cùng một đơn.',
    icon3D: '👨‍👩‍👧‍👦',
    highlightColor: 'from-violet-500 to-fuchsia-600',
    bannerImage: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=600'
  }
];
