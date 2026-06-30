/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, InsurancePackage, EmployeeInsured, SurveyInfo, InvoiceInfo } from '../types';
import { INSURANCE_PACKAGES, INITIAL_EMPLOYEES } from '../data';
import { 
  ArrowLeft, Check, AlertCircle, FileText, Users, DollarSign, Heart, 
  Plus, Trash2, ChevronDown, ChevronUp, Copy, Download, Home, Info, Upload, CheckCircle2, ShieldAlert,
  Activity, Building2, UserPlus, CreditCard, Clock, FileCheck, Shield, Plane, Users2
} from 'lucide-react';

export const ELITECARE_COMPARISON_ROWS = [
  {
    category: 'Phạm vi địa lý được bảo hiểm',
    dong: 'Việt Nam',
    bac: 'Việt Nam',
    vang: 'Châu Á (loại trừ Nhật Bản & Hồng Kông)',
    kimcuong: 'Toàn thế giới (loại trừ Mỹ & Canada)'
  },
  {
    category: 'Tiền giường/ ngày',
    dong: '$ 150',
    bac: '$ 200',
    vang: '$ 300',
    kimcuong: '$ 800'
  },
  {
    category: 'Phòng chăm sóc đặc biệt (tối đa 30 ngày/năm)',
    dong: '$ 800 / ngày',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Các chi phí bệnh viện tổng hợp (các chi phí y tế cần thiết phát sinh trong thời gian điều trị nội trú)',
    dong: '$ 800 / ngày',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Chi phí vật lý trị liệu (giới hạn tối đa 60 ngày cho toàn bộ thời gian bảo hiểm)',
    dong: '$ 70',
    bac: '$ 100',
    vang: '$ 200',
    kimcuong: '$ 500'
  },
  {
    category: 'Chi phí khám trước khi nhập viện (trong vòng 30 ngày)',
    dong: '$ 800',
    bac: '$ 1,000',
    vang: '$ 2,000',
    kimcuong: '$ 4,000'
  },
  {
    category: 'Chi phí điều trị & y tá chăm sóc tại nhà ngay sau khi xuất viện (trong vòng 90 ngày)',
    dong: '$ 800',
    bac: '$ 1,000',
    vang: '$ 2,000',
    kimcuong: '$ 4,000'
  },
  {
    category: 'Chi phí phẫu thuật',
    dong: 'Toàn bộ',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Phẫu thuật ngoại trú/ lần',
    dong: '$ 1,000',
    bac: '$ 1,500',
    vang: '$ 3,000',
    kimcuong: '$ 6,000'
  },
  {
    category: 'Cấy ghép nội tạng/giới hạn cả đời',
    dong: '$ 15,000',
    bac: '$ 30,000',
    vang: '$ 40,000',
    kimcuong: '$ 100,000'
  },
  {
    category: 'Điều trị cấp cứu do bệnh hoặc tai nạn',
    dong: 'Toàn bộ',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Điều trị răng cấp cứu do tai nạn',
    dong: '$ 10,000 (Chỉ áp dụng cho HĐ nhóm)',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Điều trị thai sản cấp cứu do tai nạn',
    dong: '$ 10,000 (Chỉ áp dụng cho HĐ nhóm)',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Chi phí vận chuyển cấp cứu và hồi hương',
    dong: 'Không bảo hiểm',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Chi phí cho 01 người thân đi cùng NĐBH',
    dong: 'Không bảo hiểm',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Chi phí hồi hương thi hài',
    dong: 'Không bảo hiểm',
    bac: 'Toàn bộ',
    vang: 'Toàn bộ',
    kimcuong: 'Toàn bộ'
  },
  {
    category: 'Rối loạn tâm thần cấp tính (năm / cả đời)',
    dong: 'Không bảo hiểm',
    bac: 'Không bảo hiểm',
    vang: '$ 3,000 / năm (cả đời $ 10,000)',
    kimcuong: '$ 3,000 / năm (cả đời $ 10,000)'
  },
  {
    category: 'Trợ cấp nằm viện/đêm (tối đa 20 đêm/năm)',
    dong: '$ 5',
    bac: '$ 5',
    vang: '$ 10',
    kimcuong: '$ 15'
  },
  {
    category: 'Giới hạn phụ cho bệnh đặc biệt/cả đời (đơn cá nhân & gia đình)',
    dong: '$ 30,000',
    bac: '$ 50,000',
    vang: '$ 100,000',
    kimcuong: '$ 150,000'
  }
];

export const CORPORATE_PRODUCTS = [
  {
    id: 'pti-care-elite',
    name: 'Bảo hiểm sức khoẻ cao cấp Elitecare',
    tagline: 'Phúc lợi Sức khỏe Toàn diện Cao cấp',
    description: 'Dòng sản phẩm sức khỏe cao cấp dành cho doanh nghiệp, có quyền lợi toàn diện (nội trú, ngoại trú, nha khoa, thai sản) và bảo lãnh viện phí cao cấp.',
    icon: '🏆',
    packages: [
      {
        id: 'dong' as const,
        name: '🥉 Elite Đồng (IP1)',
        levelLabel: 'Phạm vi địa lý Việt Nam',
        sumInsuredText: '$ 30,000',
        price: 30000,
        inpatientLimit: 50,
        outpatientLimit: 10,
        maternityLimit: 15,
        dentalLimit: 3,
        accidentLimit: 100,
        color: 'text-amber-700',
        borderColor: 'border-amber-200 hover:border-amber-400',
        bgSelected: 'bg-amber-50/50 border-amber-500'
      },
      {
        id: 'bac' as const,
        name: '🥈 Elite Bạc (IP2)',
        levelLabel: 'Phạm vi địa lý Việt Nam',
        sumInsuredText: '$ 50,000',
        price: 50000,
        inpatientLimit: 100,
        outpatientLimit: 15,
        maternityLimit: 20,
        dentalLimit: 5,
        accidentLimit: 200,
        color: 'text-slate-400',
        borderColor: 'border-slate-200 hover:border-slate-400',
        bgSelected: 'bg-slate-50/50 border-slate-500'
      },
      {
        id: 'vang' as const,
        name: '🥇 Elite Vàng (IP3)',
        levelLabel: 'Phạm vi địa lý Châu Á (loại trừ Nhật Bản & Hồng Kông)',
        sumInsuredText: '$ 100,000',
        price: 100000,
        inpatientLimit: 200,
        outpatientLimit: 25,
        maternityLimit: 35,
        dentalLimit: 8,
        accidentLimit: 350,
        color: 'text-yellow-500',
        borderColor: 'border-yellow-200 hover:border-yellow-400',
        bgSelected: 'bg-yellow-50/40 border-yellow-500'
      },
      {
        id: 'kimcuong' as const,
        name: '💎 Elite Kim Cương (IP4)',
        levelLabel: 'Phạm vi địa lý Toàn thế giới (loại trừ Mỹ & Canada)',
        sumInsuredText: '$ 250,000',
        price: 250000,
        inpatientLimit: 400,
        outpatientLimit: 60,
        maternityLimit: 50,
        dentalLimit: 15,
        accidentLimit: 600,
        color: 'text-cyan-500',
        borderColor: 'border-cyan-200 hover:border-cyan-400',
        bgSelected: 'bg-cyan-50/40 border-cyan-500'
      }
    ]
  },
  {
    id: 'phuc-an-sinh',
    name: 'Bảo hiểm sức khỏe',
    tagline: 'Sức khỏe Doanh nghiệp Phổ thông',
    description: 'Các gói bảo hiểm sức khỏe phổ thông hơn, tập trung vào chi phí y tế cơ bản và bảo lãnh điều trị nội trú, ngoại trú kinh tế.',
    icon: '🏥',
    packages: [
      {
        id: 'dong' as const,
        name: '🥉 Đồng Cơ bản',
        levelLabel: 'Nhân viên phổ thông',
        price: 1800000,
        inpatientLimit: 20,
        outpatientLimit: 3,
        maternityLimit: 0,
        dentalLimit: 1,
        accidentLimit: 30,
        color: 'text-amber-700',
        borderColor: 'border-amber-200 hover:border-amber-400',
        bgSelected: 'bg-amber-50/50 border-amber-500'
      },
      {
        id: 'bac' as const,
        name: '🥈 Bạc Phổ thông',
        levelLabel: 'Nhân viên chính thức',
        price: 3200000,
        inpatientLimit: 40,
        outpatientLimit: 6,
        maternityLimit: 8,
        dentalLimit: 2,
        accidentLimit: 60,
        color: 'text-slate-400',
        borderColor: 'border-slate-200 hover:border-slate-400',
        bgSelected: 'bg-slate-50/50 border-slate-500'
      },
      {
        id: 'vang' as const,
        name: '🥇 Vàng Nâng cao',
        levelLabel: 'Trưởng nhóm / Quản lý',
        price: 5800000,
        inpatientLimit: 80,
        outpatientLimit: 12,
        maternityLimit: 15,
        dentalLimit: 4,
        accidentLimit: 120,
        color: 'text-yellow-500',
        borderColor: 'border-yellow-200 hover:border-yellow-400',
        bgSelected: 'bg-yellow-50/40 border-yellow-500'
      },
      {
        id: 'kimcuong' as const,
        name: '💎 Kim Cương Toàn diện',
        levelLabel: 'Ban Giám đốc / C-Level',
        price: 9500000,
        inpatientLimit: 150,
        outpatientLimit: 20,
        maternityLimit: 25,
        dentalLimit: 6,
        accidentLimit: 200,
        color: 'text-cyan-500',
        borderColor: 'border-cyan-200 hover:border-cyan-400',
        bgSelected: 'bg-cyan-50/40 border-cyan-500'
      }
    ]
  },
  {
    id: 'tai-nan-con-nguoi',
    name: 'Bảo Hiểm Tai Nạn Con Người',
    tagline: 'An tâm Lao động & Sinh hoạt',
    description: 'Bảo hiểm tối ưu cho các rủi ro tử vong hoặc thương tật thân thể do tai nạn trong thời gian lao động hoặc sinh hoạt thường ngày.',
    icon: '👷',
    packages: [
      {
        id: 'dong' as const,
        name: '🥉 Tai nạn Đồng',
        levelLabel: 'Hạn mức 50 triệu',
        price: 350000,
        accidentLimit: 50,
        customLimits: [
          { label: 'Tử vong do tai nạn', value: '50 Triệu đ' },
          { label: 'Thương tật toàn bộ/bộ phận', value: 'Đến 50 Triệu đ' },
          { label: 'Chi phí y tế do tai nạn', value: 'Tối đa 5 Triệu đ/vụ' }
        ],
        color: 'text-amber-700',
        borderColor: 'border-amber-200 hover:border-amber-400',
        bgSelected: 'bg-amber-50/50 border-amber-500'
      },
      {
        id: 'bac' as const,
        name: '🥈 Tai nạn Bạc',
        levelLabel: 'Hạn mức 100 triệu',
        price: 650000,
        accidentLimit: 100,
        customLimits: [
          { label: 'Tử vong do tai nạn', value: '100 Triệu đ' },
          { label: 'Thương tật toàn bộ/bộ phận', value: 'Đến 100 Triệu đ' },
          { label: 'Chi phí y tế do tai nạn', value: 'Tối đa 10 Triệu đ/vụ' }
        ],
        color: 'text-slate-400',
        borderColor: 'border-slate-200 hover:border-slate-400',
        bgSelected: 'bg-slate-50/50 border-slate-500'
      },
      {
        id: 'vang' as const,
        name: '🥇 Tai nạn Vàng',
        levelLabel: 'Hạn mức 200 triệu',
        price: 1200000,
        accidentLimit: 200,
        customLimits: [
          { label: 'Tử vong do tai nạn', value: '200 Triệu đ' },
          { label: 'Thương tật toàn bộ/bộ phận', value: 'Đến 200 Triệu đ' },
          { label: 'Chi phí y tế do tai nạn', value: 'Tối đa 20 Triệu đ/vụ' }
        ],
        color: 'text-yellow-500',
        borderColor: 'border-yellow-200 hover:border-yellow-400',
        bgSelected: 'bg-yellow-50/40 border-yellow-500'
      },
      {
        id: 'kimcuong' as const,
        name: '💎 Tai nạn Kim Cương',
        levelLabel: 'Hạn mức 500 triệu',
        price: 2500000,
        accidentLimit: 500,
        customLimits: [
          { label: 'Tử vong do tai nạn', value: '500 Triệu đ' },
          { label: 'Thương tật toàn bộ/bộ phận', value: 'Đến 500 Triệu đ' },
          { label: 'Chi phí y tế do tai nạn', value: 'Tối đa 50 Triệu đ/vụ' }
        ],
        color: 'text-cyan-500',
        borderColor: 'border-cyan-200 hover:border-cyan-400',
        bgSelected: 'bg-cyan-50/40 border-cyan-500'
      }
    ]
  },
  {
    id: 'du-lich-quoc-te',
    name: 'Bảo hiểm du lịch Quốc tế',
    tagline: 'An tâm Di chuyển Toàn cầu',
    description: 'Bảo vệ toàn diện cho nhân sự khi đi công tác nước ngoài, hỗ trợ y tế khẩn cấp, mất mát hành lý và gián đoạn chuyến bay.',
    icon: '✈️',
    packages: [
      {
        id: 'dong' as const,
        name: '🥉 Du lịch Á - Âu',
        levelLabel: 'Hạn mức $30,000',
        price: 750000,
        accidentLimit: 100,
        customLimits: [
          { label: 'Y tế khẩn cấp quốc tế', value: 'Đến $30,000 (~700 Triệu)' },
          { label: 'Mất mát hành lý/máy tính', value: 'Đến $1,000' },
          { label: 'Hủy/Hoãn chuyến công tác', value: 'Đến $500' }
        ],
        color: 'text-amber-700',
        borderColor: 'border-amber-200 hover:border-amber-400',
        bgSelected: 'bg-amber-50/50 border-amber-500'
      },
      {
        id: 'bac' as const,
        name: '🥈 Du lịch Toàn cầu',
        levelLabel: 'Hạn mức $50,000',
        price: 1200000,
        accidentLimit: 150,
        customLimits: [
          { label: 'Y tế khẩn cấp quốc tế', value: 'Đến $50,000 (~1.2 Tỷ)' },
          { label: 'Mất mát hành lý/máy tính', value: 'Đến $1,500' },
          { label: 'Hủy/Hoãn chuyến công tác', value: 'Đến $1,000' }
        ],
        color: 'text-slate-400',
        borderColor: 'border-slate-200 hover:border-slate-400',
        bgSelected: 'bg-slate-50/50 border-slate-500'
      },
      {
        id: 'vang' as const,
        name: '🥇 Du lịch Toàn cầu VIP',
        levelLabel: 'Hạn mức $100,000',
        price: 2200000,
        accidentLimit: 300,
        customLimits: [
          { label: 'Y tế khẩn cấp quốc tế', value: 'Đến $100,000 (~2.4 Tỷ)' },
          { label: 'Mất mát hành lý/máy tính', value: 'Đến $3,000' },
          { label: 'Hủy/Hoãn chuyến công tác', value: 'Đến $2,000' }
        ],
        color: 'text-yellow-500',
        borderColor: 'border-yellow-200 hover:border-yellow-400',
        bgSelected: 'bg-yellow-50/40 border-yellow-500'
      },
      {
        id: 'kimcuong' as const,
        name: '💎 Toàn cầu VIP Premium',
        levelLabel: 'Hạn mức $150,000',
        price: 3500000,
        accidentLimit: 500,
        customLimits: [
          { label: 'Y tế khẩn cấp quốc tế', value: 'Đến $150,000 (~3.6 Tỷ)' },
          { label: 'Mất mát hành lý/máy tính', value: 'Đến $4,500' },
          { label: 'Hủy/Hoãn chuyến công tác', value: 'Đến $3,000' }
        ],
        color: 'text-cyan-500',
        borderColor: 'border-cyan-200 hover:border-cyan-400',
        bgSelected: 'bg-cyan-50/40 border-cyan-500'
      }
    ]
  },
  {
    id: 'du-lich-trong-nuoc',
    name: 'Bảo hiểm Du lịch trong nước',
    tagline: 'An tâm Trên mọi nẻo đường Việt Nam',
    description: 'Bảo vệ tối ưu cho nhân sự đi công tác trong phạm vi lãnh thổ Việt Nam, chi trả các chi phí y tế tai nạn và rủi ro di chuyển.',
    icon: '🚗',
    packages: [
      {
        id: 'dong' as const,
        name: '🥉 Hạng Đồng',
        levelLabel: 'Hạn mức 50 triệu',
        price: 150000,
        accidentLimit: 50,
        customLimits: [
          { label: 'Y tế do tai nạn', value: 'Tối đa 50 Triệu đ' },
          { label: 'Thất lạc hành lý', value: 'Đến 2 Triệu đ' },
          { label: 'Hủy/Trì hoãn bay', value: 'Đến 1.5 Triệu đ' }
        ],
        color: 'text-amber-700',
        borderColor: 'border-amber-200 hover:border-amber-400',
        bgSelected: 'bg-amber-50/50 border-amber-500'
      },
      {
        id: 'bac' as const,
        name: '🥈 Hạng Bạc',
        levelLabel: 'Hạn mức 100 triệu',
        price: 300000,
        accidentLimit: 100,
        customLimits: [
          { label: 'Y tế do tai nạn', value: 'Tối đa 100 Triệu đ' },
          { label: 'Thất lạc hành lý', value: 'Đến 3.5 Triệu đ' },
          { label: 'Hủy/Trì hoãn bay', value: 'Đến 2.5 Triệu đ' }
        ],
        color: 'text-slate-400',
        borderColor: 'border-slate-200 hover:border-slate-400',
        bgSelected: 'bg-slate-50/50 border-slate-500'
      },
      {
        id: 'vang' as const,
        name: '🥇 Hạng Vàng',
        levelLabel: 'Hạn mức 150 triệu',
        price: 450000,
        accidentLimit: 150,
        customLimits: [
          { label: 'Y tế do tai nạn', value: 'Tối đa 150 Triệu đ' },
          { label: 'Thất lạc hành lý', value: 'Đến 5 Triệu đ' },
          { label: 'Hủy/Trì hoãn bay', value: 'Đến 4 Triệu đ' }
        ],
        color: 'text-yellow-500',
        borderColor: 'border-yellow-200 hover:border-yellow-400',
        bgSelected: 'bg-yellow-50/40 border-yellow-500'
      },
      {
        id: 'kimcuong' as const,
        name: '💎 Hạng Kim Cương',
        levelLabel: 'Hạn mức 200 triệu',
        price: 600000,
        accidentLimit: 200,
        customLimits: [
          { label: 'Y tế do tai nạn', value: 'Tối đa 200 Triệu đ' },
          { label: 'Thất lạc hành lý', value: 'Đến 7 Triệu đ' },
          { label: 'Hủy/Trì hoãn bay', value: 'Đến 5 Triệu đ' }
        ],
        color: 'text-cyan-500',
        borderColor: 'border-cyan-200 hover:border-cyan-400',
        bgSelected: 'bg-cyan-50/40 border-cyan-500'
      }
    ]
  },
  {
    id: 'boi-thuong-nguoi-lao-dong',
    name: 'Bảo hiểm Bồi thường Người lao động',
    tagline: 'Phòng ngừa Rủi ro Pháp lý Doanh nghiệp',
    description: 'Bảo vệ doanh nghiệp trước trách nhiệm pháp lý phải bồi thường cho người lao động khi xảy ra tai nạn lao động hoặc bệnh nghề nghiệp.',
    icon: '💼',
    packages: [
      {
        id: 'dong' as const,
        name: '🥉 Trách nhiệm Đồng',
        levelLabel: 'Hạn mức 80M/vụ',
        price: 450000,
        accidentLimit: 80,
        customLimits: [
          { label: 'Bồi thường tai nạn lao động', value: 'Theo luật quy định' },
          { label: 'Trợ cấp lương nghỉ việc', value: 'Tối đa 6 tháng lương' },
          { label: 'Chi phí y tế/Cấp cứu khẩn', value: 'Tối đa 5 Triệu đ/người' }
        ],
        color: 'text-amber-700',
        borderColor: 'border-amber-200 hover:border-amber-400',
        bgSelected: 'bg-amber-50/50 border-amber-500'
      },
      {
        id: 'bac' as const,
        name: '🥈 Trách nhiệm Bạc',
        levelLabel: 'Hạn mức 150M/vụ',
        price: 850000,
        accidentLimit: 150,
        customLimits: [
          { label: 'Bồi thường tai nạn lao động', value: 'Theo luật quy định' },
          { label: 'Trợ cấp lương nghỉ việc', value: 'Tối đa 12 tháng lương' },
          { label: 'Chi phí y tế/Cấp cứu khẩn', value: 'Tối đa 10 Triệu đ/người' }
        ],
        color: 'text-slate-400',
        borderColor: 'border-slate-200 hover:border-slate-400',
        bgSelected: 'bg-slate-50/50 border-slate-500'
      },
      {
        id: 'vang' as const,
        name: '🥇 Trách nhiệm Vàng',
        levelLabel: 'Hạn mức 300M/vụ',
        price: 1500000,
        accidentLimit: 300,
        customLimits: [
          { label: 'Bồi thường tai nạn lao động', value: 'Theo luật quy định' },
          { label: 'Trợ cấp lương nghỉ việc', value: 'Toàn bộ thời gian điều trị' },
          { label: 'Chi phí y tế/Cấp cứu khẩn', value: 'Tối đa 20 Triệu đ/người' }
        ],
        color: 'text-yellow-500',
        borderColor: 'border-yellow-200 hover:border-yellow-400',
        bgSelected: 'bg-yellow-50/40 border-yellow-500'
      },
      {
        id: 'kimcuong' as const,
        name: '💎 Trách nhiệm Kim Cương',
        levelLabel: 'Hạn mức 600M/vụ',
        price: 2800000,
        accidentLimit: 600,
        customLimits: [
          { label: 'Bồi thường tai nạn lao động', value: '100% lương + Trợ cấp người thân' },
          { label: 'Trợ cấp lương nghỉ việc', value: 'Đầy đủ thời gian nghỉ dưỡng' },
          { label: 'Chi phí y tế/Cấp cứu khẩn', value: 'Tối đa 50 Triệu đ/người' }
        ],
        color: 'text-cyan-500',
        borderColor: 'border-cyan-200 hover:border-cyan-400',
        bgSelected: 'bg-cyan-50/40 border-cyan-500'
      }
    ]
  }
];

export const getDetailedBenefits = (productId: string, pkg: any) => {
  const isElite = productId === 'pti-care-elite';
  const isAnSinh = productId === 'phuc-an-sinh';

  if (isElite) {
    const pkgId = pkg.id as 'dong' | 'bac' | 'vang' | 'kimcuong';
    return ELITECARE_COMPARISON_ROWS.map((row, index) => {
      let limitVal = '';
      if (pkgId === 'dong') limitVal = row.dong;
      else if (pkgId === 'bac') limitVal = row.bac;
      else if (pkgId === 'vang') limitVal = row.vang;
      else if (pkgId === 'kimcuong') limitVal = row.kimcuong;

      return {
        id: index + 1,
        benefit: row.category,
        limit: limitVal
      };
    });
  }

  if (isAnSinh) {
    const inpatient = pkg.inpatientLimit || 0;
    const outpatient = pkg.outpatientLimit || 0;
    const maternity = pkg.maternityLimit || 0;
    const dental = pkg.dentalLimit || 0;
    const accident = pkg.accidentLimit || 0;

    return [
      { id: 1, benefit: 'Điều trị nội trú do ốm đau, bệnh tật, tai nạn (Phẫu thuật, chi phí nằm viện, v.v.)', limit: `${inpatient} Triệu đồng / năm` },
      { id: 2, benefit: 'Điều trị ngoại trú do bệnh, tai nạn (Khám bệnh, xét nghiệm, thuốc kê đơn, điều trị trong ngày)', limit: `${outpatient} Triệu đồng / năm (Tối đa 10 lần khám)` },
      { id: 3, benefit: 'Chăm sóc sức khỏe Thai sản & Sinh đẻ (Chi phí sinh thường, sinh mổ, dưỡng nhi)', limit: maternity > 0 ? `${maternity} Triệu đồng / năm` : 'Không bảo hiểm ở gói này' },
      { id: 4, benefit: 'Chăm sóc và điều trị Nha khoa (Cạo vôi răng, điều trị tủy, hàn răng bệnh lý, nhổ răng)', limit: dental > 0 ? `${dental} Triệu đồng / năm` : 'Không bảo hiểm ở gói này' },
      { id: 5, benefit: 'Bảo hiểm Tử vong hoặc Thương tật toàn bộ vĩnh viễn do Tai nạn 24/24', limit: `${accident} Triệu đồng` },
      { id: 6, benefit: 'Bảo hiểm Tử vong hoặc Thương tật toàn bộ vĩnh viễn do Ốm đau, Bệnh tật hiểm nghèo', limit: `${Math.round(inpatient * 0.5)} Triệu đồng` },
      { id: 7, benefit: 'Chi phí vận chuyển y tế cấp cứu bằng xe cứu thương trong nước', limit: 'Tối đa 10 Triệu đồng / năm' },
      { id: 8, benefit: 'Bảo lãnh viện phí trực tiếp tại hơn 300 bệnh viện/phòng khám liên kết với PTI', limit: 'Hỗ trợ bảo lãnh 24/7' },
    ];
  }

  if (productId === 'tai-nan-con-nguoi') {
    const limit = pkg.accidentLimit || 50;
    return [
      { id: 1, benefit: 'Bảo hiểm Tử vong do Tai nạn xảy ra trong thời hạn bảo hiểm', limit: `${limit} Triệu đồng` },
      { id: 2, benefit: 'Thương tật toàn bộ vĩnh viễn do Tai nạn (mất hoàn toàn khả năng lao động, v.v.)', limit: `${limit} Triệu đồng` },
      { id: 3, benefit: 'Thương tật bộ phận vĩnh viễn do Tai nạn (mất chi, mất ngón, giảm thị lực, v.v.)', limit: `Theo bảng tỷ lệ % thương tật của PTI (tối đa ${limit} Triệu đồng)` },
      { id: 4, benefit: 'Chi phí y tế thực tế, hợp lý phát sinh để điều trị thương tật do tai nạn', limit: `Tối đa ${Math.round(limit * 0.1)} Triệu đồng / vụ` },
      { id: 5, benefit: 'Trợ cấp nằm viện điều trị tai nạn (Áp dụng từ ngày thứ 3 trở đi)', limit: `${limit === 500 ? '300.000' : limit === 200 ? '200.000' : '150.000'} đ/ngày (Tối đa 60 ngày/năm)` },
    ];
  }

  if (productId === 'boi-thuong-nguoi-lao-dong') {
    const limit = pkg.accidentLimit || 80;
    return [
      { id: 1, benefit: 'Trách nhiệm bồi thường pháp lý của doanh nghiệp đối với người lao động bị tai nạn lao động', limit: `Lên đến ${limit} Triệu đồng / người / vụ` },
      { id: 2, benefit: 'Trách nhiệm bồi thường đối với bệnh nghề nghiệp của người lao động phát sinh khi làm việc', limit: `Lên đến ${limit} Triệu đồng / người / vụ` },
      { id: 3, benefit: 'Chi phí cấp cứu khẩn cấp & sơ cứu y tế ban đầu tại nơi làm việc', limit: `Tối đa 15% hạn mức bồi thường` },
      { id: 4, benefit: 'Chi phí y tế phát sinh phục vụ điều trị chấn thương (phẫu thuật, thuốc, phục hồi chức năng)', limit: `Theo hóa đơn thực tế (tối đa ${Math.round(limit * 0.25)} Triệu đồng)` },
      { id: 5, benefit: 'Hỗ trợ tiền lương/thu nhập trong thời gian điều trị theo chỉ định của bác sĩ', limit: '100% mức lương hợp đồng lao động (Tối đa 12 tháng)' },
      { id: 6, benefit: 'Chi phí pháp lý phòng vệ cho doanh nghiệp trước tòa án hoặc trọng tài', limit: 'Hỗ trợ toàn bộ chi phí hợp lý phát sinh' },
    ];
  }

  if (productId === 'du-lich-doanh-nghiep') {
    const isNoidia = pkg.id === 'dong';
    return [
      { id: 1, benefit: 'Bảo hiểm Tai nạn con người (Tử vong hoặc thương tật vĩnh viễn trong chuyến đi)', limit: isNoidia ? '50 Triệu đồng' : 'Lên đến 1.5 Tỷ đồng' },
      { id: 2, benefit: 'Chi phí điều trị y tế khẩn cấp phát sinh do bệnh tật hoặc tai nạn trong hành trình', limit: isNoidia ? 'Tối đa 50 Triệu đồng' : 'Lên đến 2.4 Tỷ đồng (tương đương $100,000)' },
      { id: 3, benefit: 'Dịch vụ cứu trợ y tế khẩn cấp toàn cầu SOS (Vận chuyển cấp cứu, hồi hương y tế)', limit: isNoidia ? 'Hỗ trợ xe cứu thương' : 'Thanh toán thực tế không giới hạn' },
      { id: 4, benefit: 'Bồi thường hành lý cá nhân, tư trang bị mất mát, thất lạc hoặc hư hỏng do vận chuyển', limit: isNoidia ? 'Tối đa 2 Triệu đồng' : 'Lên đến 45 Triệu đồng' },
      { id: 5, benefit: 'Bồi thường cho máy tính xách tay, thiết bị công nghệ phục vụ công tác của doanh nghiệp', limit: isNoidia ? 'Không áp dụng' : 'Lên đến 20 Triệu đồng' },
      { id: 6, benefit: 'Trì hoãn hành trình bay hoặc hủy chuyến do thời tiết, đình công, sự cố kỹ thuật hãng bay', limit: isNoidia ? 'Đến 1.5 Triệu đồng' : 'Lên đến 10 Triệu đồng (Trợ cấp sau mỗi 6 tiếng hoãn)' },
      { id: 7, benefit: 'Mất giấy tờ thông hành, hộ chiếu, tiền mặt do mất cắp trong chuyến công tác', limit: isNoidia ? 'Không áp dụng' : 'Hỗ trợ làm lại giấy tờ lên đến 15 Triệu đồng' },
    ];
  }

  return [];
};

interface IssuanceWizardProps {
  user: UserProfile;
  onBackToHome: () => void;
  initialProductId?: string;
}

export default function IssuanceWizard({ user, onBackToHome, initialProductId }: IssuanceWizardProps) {
  // Product state
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProductId || 'pti-care-elite');

  // Sync state if initialProductId changes
  useEffect(() => {
    if (initialProductId) {
      setSelectedProductId(initialProductId);
    }
  }, [initialProductId]);

  const selectedProduct = CORPORATE_PRODUCTS.find(p => p.id === selectedProductId) || CORPORATE_PRODUCTS[0];
  const packages = selectedProduct.packages;

  // Main form states
  const [survey, setSurvey] = useState<SurveyInfo>({
    corporateName: 'Công ty Cổ phần Công nghệ ABC',
    taxCode: '0109876543',
    industry: 'Công nghệ thông tin',
    employeeCount: 50,
    averageAge: '25 - 38 tuổi',
    startDate: '2026-07-01',
    endDate: '2027-06-30',
    contractType: 'Hợp đồng mới',
    coverageArea: 'Trong lãnh thổ Việt Nam',
    packageGroup: 'PTICare EB – Nâng cao',
    includeDependents: 'Không'
  });

  // STEP 2: Chào giá (Quotation) pricing counts
  const [countDong, setCountDong] = useState(2);
  const [countBac, setCountBac] = useState(2);
  const [countVang, setCountVang] = useState(1);
  const [countKimCuong, setCountKimCuong] = useState(1);
  const [discountPercent, setDiscountPercent] = useState(10);
  
  // Commission percentage pre-filled from user role
  const getCommissionDefault = () => {
    if (user.role === 'CA') return 15;
    if (user.role === 'ICA') return 20;
    return 10;
  };
  const [commissionPercent, setCommissionPercent] = useState(getCommissionDefault());

  // Selected Package to show detail limit card
  const [selectedPackageDetail, setSelectedPackageDetail] = useState<'dong' | 'bac' | 'vang' | 'kimcuong'>('bac');

  // Corporate profiles & documents
  const [corpAddress, setCorpAddress] = useState('Tầng 12, Tòa nhà Keangnam Landmark 72, Đường Phạm Hùng, Quận Nam Từ Liêm, Hà Nội');
  const [legalRep, setLegalRep] = useState('Nguyễn Tiến Dũng');
  const [legalRole, setLegalRole] = useState('Tổng Giám đốc');
  const [gpkdFile, setGpkdFile] = useState<string | null>(
    'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2YwZjlmYyIvPjwvc3ZnPg=='
  );
  const [gpkdFileName, setGpkdFileName] = useState('GPKD_Cong_nghe_ABC.pdf');

  // Employees & Health screening state
  const [employees, setEmployees] = useState<EmployeeInsured[]>(INITIAL_EMPLOYEES);
  const [openEmployeeId, setOpenEmployeeId] = useState<string | null>('EMP003'); // open one initially
  
  // Add Employee Form State
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpDob, setNewEmpDob] = useState('');
  const [newEmpIdNum, setNewEmpIdNum] = useState('');
  const [newEmpGender, setNewEmpGender] = useState<'Nam' | 'Nữ'>('Nam');
  const [newEmpPkg, setNewEmpPkg] = useState<'dong' | 'bac' | 'vang' | 'kimcuong'>('bac');
  const [newEmpStatus, setNewEmpStatus] = useState<'KH mới' | 'KH tái tục' | 'KH tái tục không liên tục'>('KH mới');
  const [newEmpRelationship, setNewEmpRelationship] = useState<'nhanvien' | 'vo_chong' | 'con'>('nhanvien');
  const [newEmpIsStudying, setNewEmpIsStudying] = useState(false);
  const [isScanningRAG, setIsScanningRAG] = useState(false);
  const [ragStatus, setRagStatus] = useState<'none' | 'prefilled'>('none');
  const [isFirstInsuredBuyer, setIsFirstInsuredBuyer] = useState(true);
  const [cccdUploaded, setCccdUploaded] = useState(false);
  const [birthCertUploaded, setBirthCertUploaded] = useState(false);
  const [showOcrBanner, setShowOcrBanner] = useState(true);

  // Elitecare product information tab state
  const [eliteTab, setEliteTab] = useState<'sanpham' | 'doituong' | 'nhom'>('sanpham');

  // Invoice details state
  const [invoice, setInvoice] = useState<InvoiceInfo>({
    paymentType: 'invoice_buyer',
    buyerName: 'Công ty Cổ phần Công nghệ ABC',
    taxCode: '0109876543',
    address: 'Tầng 12, Tòa nhà Keangnam Landmark 72, Đường Phạm Hùng, Quận Nam Từ Liêm, Hà Nội',
    email: 'finance@abc-tech.com'
  });

  // Terms & Conditions checkbox
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState<'qr' | 'bank'>('qr');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [timerCount, setTimerCount] = useState(899); // 15 minutes in seconds

  // Benefit details modal
  const [showBenefitModal, setShowBenefitModal] = useState(false);
  const [modalBenefitPackage, setModalBenefitPackage] = useState<any>(null);

  // Sync survey info when corporate fields are edited
  useEffect(() => {
    setInvoice(prev => ({
      ...prev,
      buyerName: survey.corporateName,
      taxCode: survey.taxCode,
      address: corpAddress
    }));
  }, [survey.corporateName, survey.taxCode, corpAddress]);

  // Timer simulation for payment QR
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerCount((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Live Math calculations
  const totalEmployeesCount = countDong + countBac + countVang + countKimCuong;
  
  const baseDong = countDong * (packages[0]?.price || 0);
  const baseBac = countBac * (packages[1]?.price || 0);
  const baseVang = countVang * (packages[2]?.price || 0);
  const baseKimCuong = countKimCuong * (packages[3]?.price || 0);
  
  const totalBasePremium = baseDong + baseBac + baseVang + baseKimCuong;
  const discountAmount = totalBasePremium * (discountPercent / 100);
  const totalCustomerPremium = totalBasePremium - discountAmount; // Phí sau chiết khấu (Tổng KH thanh toán)
  const sellerCommissionAmount = totalCustomerPremium * (commissionPercent / 100); // Thù lao người bán
  const totalSellerPremium = totalCustomerPremium - sellerCommissionAmount; // Phí ròng (Tổng người bán thanh toán về PTI)

  const formatCurrency = (amount: number) => {
    if (selectedProductId === 'pti-care-elite') {
      return `$ ${amount.toLocaleString('en-US')}`;
    }
    return `${amount.toLocaleString('vi-VN')} đ`;
  };

  // Sync survey employee count when counts change
  useEffect(() => {
    setSurvey(prev => ({ ...prev, employeeCount: totalEmployeesCount }));
  }, [totalEmployeesCount]);

  // Synchronize package counts from initial/updated employees list
  // If user wants to match list with count, we can allow manual adjustment, but also auto-align if they add/remove.
  const handleGPKDUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setGpkdFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        setGpkdFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Add Employee online
  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName || !newEmpDob || !newEmpIdNum) {
      alert('Vui lòng điền đầy đủ họ tên, ngày sinh và số CCCD');
      return;
    }

    const ageDetails = (() => {
      const dob = new Date(newEmpDob);
      const now = new Date();
      const diffTime = now.getTime() - dob.getTime();
      if (isNaN(diffTime)) return null;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const diffYears = Math.floor(diffDays / 365.25);
      return { days: diffDays, years: diffYears };
    })();

    if (selectedProductId === 'pti-care-elite') {
      if (ageDetails) {
        // Under 15 days check
        if (ageDetails.days < 15) {
          alert('Đối tượng tham gia Elitecare phải từ 15 ngày tuổi trở lên.');
          return;
        }

        // Child specific rules
        if (newEmpRelationship === 'con') {
          if (ageDetails.years > 18 && !newEmpIsStudying) {
            alert('Quy định Elitecare: Con hợp pháp từ 18 - 24 tuổi chỉ được tham gia nếu đang học các khóa dài hạn và chưa kết hôn.');
            return;
          }
          if (ageDetails.years > 24) {
            alert('Quy định Elitecare: Con hợp pháp tối đa chỉ được bảo hiểm đến 24 tuổi.');
            return;
          }
        } else {
          // General age check for adults / main employee / spouse
          if (ageDetails.years > 70) {
            if (ageDetails.years <= 72 && newEmpStatus === 'KH tái tục') {
              // Eligible
            } else if (ageDetails.years <= 72) {
              alert('Độ tuổi 71-72 chỉ được áp dụng nếu tham gia liên tục từ năm 68 tuổi (Hồ sơ tái tục liên tục).');
              return;
            } else {
              alert('Độ tuổi tối đa tham gia Elitecare là 70 tuổi (mở rộng tối đa đến 72 tuổi đối với hồ sơ tái tục liên tục).');
              return;
            }
          }
        }
      }
    }

    const relationshipLabel = 
      newEmpRelationship === 'vo_chong' ? 'Người thân (Vợ/Chồng)' :
      newEmpRelationship === 'con' ? `Người thân (Con${newEmpIsStudying ? ' - Đang học CĐ/ĐH' : ''})` :
      newEmpPkg === 'kimcuong' ? 'Ban Giám Đốc' : newEmpPkg === 'vang' ? 'Quản lý' : 'Nhân viên chính thức';

    const newEmp: EmployeeInsured = {
      id: `EMP${Date.now().toString().substring(9)}`,
      fullName: newEmpName,
      idNumber: newEmpIdNum,
      dob: newEmpDob,
      gender: newEmpGender,
      role: relationshipLabel,
      packageId: newEmpPkg,
      status: newEmpStatus,
      healthDeclared: false,
      hasUnderlyingDisease: null,
      hasHospitalized12Months: null,
      hasSpecialTreatment: null,
      diseaseDetail: ''
    };

    setEmployees([...employees, newEmp]);
    
    // Auto adjust counts based on added employee's package
    if (newEmpPkg === 'dong') setCountDong(prev => prev + 1);
    if (newEmpPkg === 'bac') setCountBac(prev => prev + 1);
    if (newEmpPkg === 'vang') setCountVang(prev => prev + 1);
    if (newEmpPkg === 'kimcuong') setCountKimCuong(prev => prev + 1);

    // Reset fields
    setNewEmpName('');
    setNewEmpDob('');
    setNewEmpIdNum('');
    setOpenEmployeeId(newEmp.id);
  };

  const handleRemoveEmployee = (id: string, pkgId: 'dong' | 'bac' | 'vang' | 'kimcuong') => {
    setEmployees(employees.filter(emp => emp.id !== id));
    if (pkgId === 'dong' && countDong > 0) setCountDong(prev => prev - 1);
    if (pkgId === 'bac' && countBac > 0) setCountBac(prev => prev - 1);
    if (pkgId === 'vang' && countVang > 0) setCountVang(prev => prev - 1);
    if (pkgId === 'kimcuong' && countKimCuong > 0) setCountKimCuong(prev => prev - 1);
  };

  const handleHealthAnswer = (empId: string, question: 'underlying' | 'hospitalized' | 'treatment', answer: boolean) => {
    setEmployees(employees.map(emp => {
      if (emp.id === empId) {
        let updated = { ...emp };
        if (question === 'underlying') updated.hasUnderlyingDisease = answer;
        if (question === 'hospitalized') updated.hasHospitalized12Months = answer;
        if (question === 'treatment') updated.hasSpecialTreatment = answer;

        // If all 3 questions answered or first 2 answered, mark health as declared
        if (updated.hasUnderlyingDisease !== null && 
            updated.hasHospitalized12Months !== null) {
          updated.healthDeclared = true;
        }
        return updated;
      }
      return emp;
    }));
  };

  const handleDiseaseDetail = (empId: string, text: string) => {
    setEmployees(employees.map(emp => {
      if (emp.id === empId) {
        return { ...emp, diseaseDetail: text };
      }
      return emp;
    }));
  };

  const handleDiseaseDetailField = (
    empId: string, 
    field: 'diseaseName' | 'discoveryTime' | 'treatmentPlace' | 'hospDiseaseName' | 'hospTime' | 'hospTreatmentPlace', 
    text: string
  ) => {
    setEmployees(employees.map(emp => {
      if (emp.id === empId) {
        const updated = { ...emp, [field]: text };
        // Build integrated diseaseDetail text
        const parts = [];
        if (updated.hasUnderlyingDisease) {
          parts.push(`Bệnh nền: ${updated.diseaseName || 'Chưa rõ'} (${updated.discoveryTime || 'Chưa rõ'}) tại ${updated.treatmentPlace || 'Chưa rõ'}`);
        }
        if (updated.hasHospitalized12Months) {
          parts.push(`Nằm viện: ${updated.hospDiseaseName || 'Chưa rõ'} (${updated.hospTime || 'Chưa rõ'}) tại ${updated.hospTreatmentPlace || 'Chưa rõ'}`);
        }
        updated.diseaseDetail = parts.join('; ');
        return updated;
      }
      return emp;
    }));
  };

  const getInitials = (name: string) => {
    if (!name) return '??';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    const firstLetter = parts[0].charAt(0).toUpperCase();
    const lastLetter = parts[parts.length - 1].charAt(0).toUpperCase();
    return `${firstLetter}${lastLetter}`;
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Đã sao chép vào bộ nhớ tạm: ' + text);
  };

  const triggerAutoFill = () => {
    setSurvey(prev => ({
      ...prev,
      corporateName: 'Công ty Cổ phần Công nghệ ABC',
      taxCode: '0109876543',
    }));
    setCorpAddress('Tầng 12, Tòa nhà Keangnam Landmark 72, Đường Phạm Hùng, Quận Nam Từ Liêm, Hà Nội');
    setLegalRep('Nguyễn Tiến Dũng');
    setLegalRole('Tổng Giám đốc');
    alert('Đã tự động kiểm tra MST 0109876543 và đồng bộ thông tin đăng ký doanh nghiệp!');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-800">
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white px-4 md:px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBackToHome}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-700 transition-all"
            id="btn_back_home"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-sm md:text-base font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2" id="title_wizard">
              Cấp đơn bảo hiểm toàn diện cho doanh nghiệp
            </h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">HỒ SƠ ĐIỆN TỬ: PTI-EB-{new Date().getFullYear()}-82103</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[9px] text-emerald-600 font-bold">Kết nối Trực tiếp iPTI</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex px-2.5 py-1 bg-pti-blue-50 text-pti-blue-600 rounded-lg text-xs font-bold border border-pti-blue-100">
            Cán bộ khai thác: {user.fullName} ({user.role})
          </span>
          <button
            onClick={onBackToHome}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-all"
          >
            Thoát
          </button>
        </div>
      </header>

      {/* Notice Banner */}
      <div className="bg-gradient-to-r from-pti-blue-600 via-pti-blue-700 to-indigo-700 text-white px-4 py-2 text-center text-[11px] font-bold tracking-wide flex items-center justify-center gap-2">
        <span className="bg-white/20 px-1.5 py-0.5 rounded text-[9px] font-black uppercase">Mới</span>
        <span>HỆ THỐNG CẤP ĐƠN MỘT MÀN HÌNH: Khảo sát, bổ sung hồ sơ, khai báo y tế & quét QR thanh toán đồng thời.</span>
      </div>

      {/* Main Single Screen Layout Container */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto p-4 md:p-6" id="single_screen_container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT FORM PANEL: Occupies 8 columns of 12 */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Section 0: Select Corporate Insurance Program */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/60 p-5 md:p-6 shadow-xl shadow-slate-200/40 space-y-4 animate-in fade-in duration-300">
              <div className="border-b border-slate-100/60 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2">
                  <span className="p-1.5 bg-pti-blue-50/80 text-pti-blue-600 rounded-lg text-xs">🛡️</span>
                  Giải pháp bảo hiểm toàn diện cho doanh nghiệp
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">
                  Chọn một trong sáu chương trình bảo hiểm đặc thù cho nhân viên doanh nghiệp tại PTI để tự động thiết lập hạn mức quyền lợi.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {CORPORATE_PRODUCTS.map((prod) => {
                  const isActive = selectedProductId === prod.id;
                  return (
                    <div
                      key={prod.id}
                      onClick={() => {
                        setSelectedProductId(prod.id);
                        setSelectedPackageDetail('dong');
                      }}
                      className={`cursor-pointer border rounded-2xl p-3 text-center transition-all flex flex-col items-center justify-center space-y-2 select-none h-28 ${
                        isActive
                          ? 'border-pti-blue-500 bg-pti-blue-50/50 shadow-md ring-2 ring-pti-blue-500/10 scale-[1.02]'
                          : 'border-white/40 hover:border-slate-300 bg-white/70 hover:bg-white/90'
                      }`}
                    >
                      <span className="text-2xl">{prod.icon}</span>
                      <span className="text-[10px] font-black text-slate-800 leading-tight block">
                        {prod.name}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic banner detail */}
              {selectedProductId === 'pti-care-elite' ? (
                <div className="p-4 bg-gradient-to-br from-pti-blue-50/50 to-indigo-50/50 backdrop-blur-md border border-pti-blue-100/60 rounded-2xl space-y-3.5 shadow-sm">
                  <div className="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-pti-blue-100/40">
                    <h4 className="text-xs font-black text-pti-blue-900 flex items-center gap-1.5">
                      <span>🏆</span> {selectedProduct.name} — {selectedProduct.tagline}
                    </h4>
                    <span className="text-[9px] font-extrabold bg-pti-blue-100/80 text-pti-blue-800 px-2 py-0.5 rounded-full uppercase tracking-wider border border-pti-blue-200/50">
                      TIÊU CHUẨN QUỐC TẾ
                    </span>
                  </div>

                  {/* Tab Selector Buttons */}
                  <div className="flex gap-1.5 p-0.5 bg-slate-100/80 rounded-xl border border-slate-200/40">
                    <button
                      type="button"
                      onClick={() => setEliteTab('sanpham')}
                      className={`flex-1 py-1.5 px-2 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                        eliteTab === 'sanpham'
                          ? 'bg-white text-pti-blue-700 shadow-xs'
                          : 'text-slate-500 hover:text-slate-700 hover:bg-white/40'
                      }`}
                    >
                      🌟 Giới thiệu Sản phẩm
                    </button>
                    <button
                      type="button"
                      onClick={() => setEliteTab('doituong')}
                      className={`flex-1 py-1.5 px-2 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                        eliteTab === 'doituong'
                          ? 'bg-white text-pti-blue-700 shadow-xs'
                          : 'text-slate-500 hover:text-slate-700 hover:bg-white/40'
                      }`}
                    >
                      👥 Đối tượng Tham gia
                    </button>
                    <button
                      type="button"
                      onClick={() => setEliteTab('nhom')}
                      className={`flex-1 py-1.5 px-2 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                        eliteTab === 'nhom'
                          ? 'bg-white text-pti-blue-700 shadow-xs'
                          : 'text-slate-500 hover:text-slate-700 hover:bg-white/40'
                      }`}
                    >
                      🏢 Hợp đồng Nhóm (≥03 người)
                    </button>
                  </div>

                  {/* Tab Contents */}
                  <div className="text-[10.5px] text-slate-750 font-medium leading-relaxed bg-white/65 p-3.5 rounded-xl border border-white/80 shadow-3xs animate-in fade-in duration-200">
                    {eliteTab === 'sanpham' && (
                      <p>
                        Đây là sản phẩm bảo hiểm sức khỏe cao cấp phục vụ cho những người đang sinh sống và làm việc tại Việt Nam có nhu cầu được chăm sóc sức khỏe một cách toàn diện theo tiêu chuẩn quốc tế. Với quyền lợi bảo hiểm toàn diện, phạm vi bảo hiểm hoàn toàn tùy thuộc vào lựa chọn của bạn, dịch vụ chuyên nghiệp và mức phí bảo hiểm cạnh tranh trên thị trường Việt Nam, <strong className="text-pti-blue-800 font-black">Elite Care</strong> sẽ là lựa chọn tối ưu dành cho bạn và những người thân của mình.
                      </p>
                    )}
                    {eliteTab === 'doituong' && (
                      <div className="space-y-1.5">
                        <span className="font-extrabold text-slate-800 block mb-1">Điều kiện & Độ tuổi tham gia:</span>
                        <ul className="list-disc pl-4 space-y-1 font-semibold text-slate-700">
                          <li>Là những công dân Việt Nam hoặc người nước ngoài đang cư trú trong lãnh thổ Việt Nam và không rời Việt Nam quá <span className="text-pti-blue-600 font-bold">180 ngày liên tục</span>.</li>
                          <li>Độ tuổi tham gia: Từ <span className="text-pti-blue-600 font-bold">15 ngày tuổi đến 70 tuổi</span>. Mở rộng đến <span className="text-pti-blue-600 font-bold">72 tuổi</span> nếu tham gia liên tục từ năm 68 tuổi.</li>
                          <li>Không bị bệnh tâm thần hoặc thương tật vĩnh viễn từ <span className="text-pti-red-500 font-bold">80% trở lên</span>.</li>
                          <li>Không bị bệnh ung thư tại thời điểm tham gia bảo hiểm.</li>
                        </ul>
                      </div>
                    )}
                    {eliteTab === 'nhom' && (
                      <div className="space-y-1.5">
                        <span className="font-extrabold text-slate-800 block mb-1">Quy tắc Hợp đồng bảo hiểm nhóm:</span>
                        <ul className="list-disc pl-4 space-y-1 font-semibold text-slate-700">
                          <li>Là Hợp đồng bảo hiểm cấp cho những người (<span className="text-pti-blue-600 font-bold">ít nhất là 03 người</span>) của cùng một Công ty/ tổ chức.</li>
                          <li>Tham gia với kết cấu chương trình tương tự nhau do Công ty/ tổ chức đó đứng tên là Chủ hợp đồng.</li>
                          <li>
                            <strong className="text-slate-800 font-bold">Người thân (do công ty chi trả phí):</strong> là vợ, chồng, con hợp pháp từ <span className="text-pti-blue-600 font-bold">15 ngày tuổi đến 18 tuổi</span> (hoặc 24 tuổi nếu đang theo học các khóa dài hạn, chưa kết hôn) và tham gia quyền lợi không cao hơn quyền lợi của người được bảo hiểm chính (nhân viên).
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-3.5 bg-pti-blue-50/30 backdrop-blur-md border border-pti-blue-100/50 rounded-2xl space-y-1 animate-in fade-in duration-250">
                  <h4 className="text-xs font-black text-pti-blue-800 flex items-center gap-1.5">
                    <span>✨</span> {selectedProduct.name} — {selectedProduct.tagline}
                  </h4>
                  <p className="text-[10px] text-slate-600 font-medium leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>
              )}
            </div>
            
            {/* Section 1: Buyer & Corporate General Info */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/60 p-5 md:p-6 shadow-xl shadow-slate-200/40 space-y-5 animate-in fade-in duration-300" id="section_buyer_info">
              <div className="border-b border-slate-100/60 pb-3 flex justify-between items-center">
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2">
                  <span className="p-1.5 bg-pti-blue-50/80 text-pti-blue-600 rounded-lg text-xs">🏢</span>
                  Mục 1: Thông tin bên mua bảo hiểm & pháp lý
                </h3>
                <button 
                  type="button" 
                  onClick={triggerAutoFill}
                  className="text-[10px] font-bold text-pti-blue-600 hover:text-pti-blue-700 bg-pti-blue-50 px-2.5 py-1 rounded-lg border border-pti-blue-100 hover:bg-pti-blue-100/50 transition-all"
                >
                  🔍 Truy vấn MST mẫu
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                
                {/* Enterprise Tax ID */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                    Mã số thuế doanh nghiệp <span className="text-pti-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={survey.taxCode}
                      onChange={(e) => setSurvey({ ...survey, taxCode: e.target.value })}
                      placeholder="0109876543"
                      className="w-full bg-white/50 border border-slate-200 focus:border-pti-blue-500 focus:bg-white rounded-xl py-2 px-3 text-xs font-bold text-slate-800 outline-none transition-all"
                    />
                    <span className="absolute right-2.5 top-2.5 text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-black">VALID</span>
                  </div>
                </div>

                {/* Company Name */}
                <div className="md:col-span-8 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">
                    Tên doanh nghiệp đầy đủ <span className="text-pti-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={survey.corporateName}
                    onChange={(e) => setSurvey({ ...survey, corporateName: e.target.value })}
                    placeholder="Nhập tên công ty đăng ký kinh doanh..."
                    className="w-full bg-white/50 border border-slate-200 focus:border-pti-blue-500 focus:bg-white rounded-xl py-2 px-3 text-xs font-bold text-slate-800 outline-none transition-all"
                  />
                </div>

                {/* Main Office Address */}
                <div className="md:col-span-12 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">
                    Địa chỉ trụ sở chính (Theo GPKD) <span className="text-pti-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={corpAddress}
                    onChange={(e) => setCorpAddress(e.target.value)}
                    placeholder="Số nhà, đường, phường, quận, thành phố..."
                    className="w-full bg-white/50 border border-slate-200 focus:border-pti-blue-500 focus:bg-white rounded-xl py-2 px-3 text-xs font-semibold text-slate-800 outline-none transition-all"
                  />
                </div>

                {/* Legal Rep */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">Người đại diện pháp luật</label>
                  <input
                    type="text"
                    value={legalRep}
                    onChange={(e) => setLegalRep(e.target.value)}
                    placeholder="Nguyễn Tiến Dũng"
                    className="w-full bg-white/50 border border-slate-200 focus:border-pti-blue-500 focus:bg-white rounded-xl py-2 px-3 text-xs font-bold text-slate-800 outline-none transition-all"
                  />
                </div>

                {/* Legal Role */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">Chức vụ đại diện</label>
                  <input
                    type="text"
                    value={legalRole}
                    onChange={(e) => setLegalRole(e.target.value)}
                    placeholder="Tổng Giám đốc"
                    className="w-full bg-white/50 border border-slate-200 focus:border-pti-blue-500 focus:bg-white rounded-xl py-2 px-3 text-xs font-semibold text-slate-800 outline-none transition-all"
                  />
                </div>

                {/* Financial email */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">Email nhận hóa đơn & hợp đồng</label>
                  <input
                    type="email"
                    value={invoice.email}
                    onChange={(e) => setInvoice({ ...invoice, email: e.target.value })}
                    placeholder="finance@company.com"
                    className="w-full bg-white/50 border border-slate-200 focus:border-pti-blue-500 focus:bg-white rounded-xl py-2 px-3 text-xs font-semibold text-slate-800 outline-none transition-all"
                  />
                </div>

              </div>

              {/* Sub-grid of survey questions (Industry, date, scope) */}
              <div className="p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500">Lĩnh vực hoạt động</label>
                  <select
                    value={survey.industry}
                    onChange={(e) => setSurvey({ ...survey, industry: e.target.value })}
                    className="w-full bg-white/80 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-2 text-xs font-semibold outline-none"
                  >
                    <option>Công nghệ thông tin</option>
                    <option>Sản xuất / Chế biến</option>
                    <option>Thương mại / Dịch vụ</option>
                    <option>Tài chính / Ngân hàng</option>
                    <option>Y tế / Dược phẩm</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[9px] font-black text-slate-500">Hiệu lực bảo hiểm</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="date"
                      value={survey.startDate}
                      onChange={(e) => setSurvey({ ...survey, startDate: e.target.value })}
                      className="bg-white/80 border border-slate-200/60 rounded-lg py-1 px-1.5 text-xs font-semibold outline-none flex-1"
                    />
                    <span className="text-slate-400 font-bold">~</span>
                    <input
                      type="date"
                      value={survey.endDate}
                      onChange={(e) => setSurvey({ ...survey, endDate: e.target.value })}
                      className="bg-white/80 border border-slate-200/60 rounded-lg py-1 px-1.5 text-xs font-semibold outline-none flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500">Phạm vi lãnh thổ</label>
                  <select
                    value={survey.coverageArea}
                    onChange={(e) => setSurvey({ ...survey, coverageArea: e.target.value as any })}
                    className="w-full bg-white/80 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-2 text-xs font-semibold outline-none"
                  >
                    <option>Trong lãnh thổ Việt Nam</option>
                    <option>Toàn cầu (trừ Mỹ & Canada)</option>
                    <option>Toàn cầu</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500">Độ tuổi trung bình nhân sự</label>
                  <input
                    type="text"
                    value={survey.averageAge}
                    onChange={(e) => setSurvey({ ...survey, averageAge: e.target.value })}
                    className="w-full bg-white/80 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1 px-2.5 text-xs font-semibold outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500">Tính chất hợp đồng</label>
                  <select
                    value={survey.contractType}
                    onChange={(e) => setSurvey({ ...survey, contractType: e.target.value as any })}
                    className="w-full bg-white/80 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-2 text-xs font-semibold outline-none"
                  >
                    <option>Hợp đồng mới</option>
                    <option>Tái tục liên tục</option>
                    <option>Tái tục không liên tục</option>
                  </select>
                </div>

                {/* Upload scan file e-KYB */}
                <div className="space-y-1 sm:col-span-3">
                  <label className="text-[9px] font-black text-slate-500">Giấy phép đăng ký kinh doanh đính kèm</label>
                  {!gpkdFile ? (
                    <label className="flex items-center justify-between border border-dashed border-slate-200 hover:border-pti-blue-500 bg-white/80 rounded-lg px-2.5 py-1.5 cursor-pointer transition-all">
                      <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                        <Upload size={12} /> Tải giấy phép ĐKKD...
                      </span>
                      <input type="file" accept=".pdf,image/*" onChange={handleGPKDUpload} className="hidden" />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between px-2.5 py-1.5 bg-emerald-50/70 border border-emerald-100/60 rounded-lg text-[10px]">
                      <span className="font-bold text-slate-700 truncate max-w-[200px]">{gpkdFileName}</span>
                      <button 
                        onClick={() => { setGpkdFile(null); setGpkdFileName(''); }}
                        className="text-red-500 font-extrabold hover:underline"
                      >
                        Xóa
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Section 2: Insurance Packages & Pricing Calculator */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/60 p-5 md:p-6 shadow-xl shadow-slate-200/40 space-y-4 animate-in fade-in duration-300" id="section_package_config">
              <div className="border-b border-slate-100/60 pb-2">
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2">
                  <span className="p-1.5 bg-pti-blue-50/80 text-pti-blue-600 rounded-lg text-xs">💎</span>
                  Mục 2: Phân tầng quyền lợi & thiết lập chào giá
                </h3>
              </div>

              {/* Package options grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackageDetail(pkg.id)}
                    className={`cursor-pointer border rounded-2xl p-3 text-center transition-all flex flex-col justify-between ${
                      selectedPackageDetail === pkg.id 
                        ? pkg.bgSelected + ' border-pti-blue-500 shadow-md ring-2 ring-pti-blue-500/10' 
                        : 'border-white/40 hover:border-slate-200 bg-white/70'
                    }`}
                  >
                    <div>
                      <span className={`text-[11px] font-black ${pkg.color} block`}>{pkg.name}</span>
                      <span className="text-[8px] text-slate-400 font-bold block mt-0.5">{pkg.levelLabel}</span>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-slate-100/60 flex flex-col justify-end">
                      <div>
                        <span className="text-[11px] font-extrabold text-pti-red-500">{formatCurrency(pkg.price)}</span>
                        <span className="text-[8px] text-slate-400 font-bold block">/người/năm</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalBenefitPackage(pkg);
                          setShowBenefitModal(true);
                        }}
                        className="w-full mt-2 py-1 px-1 bg-pti-blue-50 hover:bg-pti-blue-100 text-pti-blue-700 hover:text-pti-blue-800 rounded-lg text-[8px] font-extrabold border border-pti-blue-100/50 hover:border-pti-blue-200 transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        🔍 Xem chi tiết
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Benefit breakdown for chosen package */}
              {selectedProductId !== 'pti-care-elite' && selectedPackageDetail && (() => {
                const pkg = packages.find(p => p.id === selectedPackageDetail)!;
                const isElite = selectedProductId === 'pti-care-elite';
                const isAnSinh = selectedProductId === 'phuc-an-sinh';
                return (
                  <div className="p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 space-y-4">
                    <div className="flex justify-between items-center flex-wrap gap-2 pb-1">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-wide flex items-center gap-1">
                        <span>📊</span> Hạn mức chi tiết chương trình: <strong className="text-pti-blue-800 font-extrabold">{pkg.name}</strong>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setModalBenefitPackage(pkg);
                            setShowBenefitModal(true);
                          }}
                          className="px-2 py-0.5 bg-pti-blue-600 hover:bg-pti-blue-700 text-white rounded text-[9px] font-bold shadow-xs hover:shadow-sm transition-all cursor-pointer flex items-center gap-1"
                        >
                          👁️ Xem dạng Bảng Đọc dọc
                        </button>
                      </div>
                    </div>

                    {isElite ? (
                      <div className="space-y-4">
                        {/* Elitecare summary quick-cards */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                          <div className={`p-2 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border transition-all ${selectedPackageDetail === 'dong' ? 'border-amber-400 shadow-3xs ring-2 ring-amber-500/10' : 'border-slate-200/40 bg-white/60'}`}>
                            <span className="text-[8.5px] text-amber-800 font-extrabold block">ĐỊA LÝ BẢO HIỂM</span>
                            <span className="font-extrabold text-slate-800 text-[11px] mt-0.5 block">
                              {selectedPackageDetail === 'dong' || selectedPackageDetail === 'bac' ? 'Việt Nam' : selectedPackageDetail === 'vang' ? 'Châu Á (trừ JP & HK)' : 'Toàn cầu (trừ US & CA)'}
                            </span>
                          </div>
                          <div className={`p-2 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border transition-all ${selectedPackageDetail === 'bac' ? 'border-pti-blue-400 shadow-3xs ring-2 ring-pti-blue-500/10' : 'border-slate-200/40 bg-white/60'}`}>
                            <span className="text-[8.5px] text-pti-blue-800 font-extrabold block">TIỀN GIƯỜNG / NGÀY</span>
                            <span className="font-extrabold text-slate-800 text-[11px] mt-0.5 block">
                              {selectedPackageDetail === 'dong' ? '$ 150' : selectedPackageDetail === 'bac' ? '$ 200' : selectedPackageDetail === 'vang' ? '$ 300' : '$ 800'}
                            </span>
                          </div>
                          <div className={`p-2 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border transition-all ${selectedPackageDetail === 'vang' ? 'border-emerald-400 shadow-3xs ring-2 ring-emerald-500/10' : 'border-slate-200/40 bg-white/60'}`}>
                            <span className="text-[8.5px] text-emerald-800 font-extrabold block">PHÒNG CHĂM SÓC ĐẶC BIỆT</span>
                            <span className="font-extrabold text-slate-800 text-[11px] mt-0.5 block">
                              {selectedPackageDetail === 'dong' ? '$ 800 / ngày' : 'Toàn bộ'}
                            </span>
                          </div>
                          <div className={`p-2 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border transition-all ${selectedPackageDetail === 'kimcuong' ? 'border-purple-400 shadow-3xs ring-2 ring-purple-500/10' : 'border-slate-200/40 bg-white/60'}`}>
                            <span className="text-[8.5px] text-purple-800 font-extrabold block">BỆNH ĐẶC BIỆT (CẢ ĐỜI)</span>
                            <span className="font-extrabold text-slate-800 text-[11px] mt-0.5 block">
                              {selectedPackageDetail === 'dong' ? '$ 30,000' : selectedPackageDetail === 'bac' ? '$ 50,000' : selectedPackageDetail === 'vang' ? '$ 100,000' : '$ 150,000'}
                            </span>
                          </div>
                        </div>

                        {/* Beautiful Comparison Grid Table */}
                        <div className="border border-amber-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                          <div className="py-2.5 px-3 bg-[#FCF8E3] border-b border-amber-200 flex flex-wrap justify-between items-center gap-2">
                            <span className="text-[10.5px] font-black text-[#8A6D3B] tracking-tight flex items-center gap-1">
                              <span>⚜️</span> BẢNG QUYỀN LỢI CHI TIẾT ELITECARE (THEO ẢNH GỐC)
                            </span>
                            <span className="text-[8.5px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200/50">
                              Mức bảo hiểm bằng USD ($)
                            </span>
                          </div>
                          <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
                            <table className="w-full text-left border-collapse min-w-[620px]">
                              <thead>
                                <tr className="bg-amber-50/70 text-[9px] font-black text-amber-900 border-b border-amber-200 uppercase">
                                  <th className="py-2 px-3 border-r border-amber-100/65 w-[240px]">Nội dung bảo hiểm</th>
                                  <th className={`py-2 px-3 text-center border-r border-amber-100/65 transition-colors ${selectedPackageDetail === 'dong' ? 'bg-amber-100/60 font-black' : 'bg-slate-50/30'}`}>
                                    IP1 (Đồng) <span className="block text-[8px] text-amber-700 font-bold">$ 30,000</span>
                                  </th>
                                  <th className={`py-2 px-3 text-center border-r border-amber-100/65 transition-colors ${selectedPackageDetail === 'bac' ? 'bg-slate-100/80 font-black' : 'bg-slate-50/30'}`}>
                                    IP2 (Bạc) <span className="block text-[8px] text-slate-500 font-bold">$ 50,000</span>
                                  </th>
                                  <th className={`py-2 px-3 text-center border-r border-amber-100/65 transition-colors ${selectedPackageDetail === 'vang' ? 'bg-yellow-100/60 font-black' : 'bg-slate-50/30'}`}>
                                    IP3 (Vàng) <span className="block text-[8px] text-yellow-700 font-bold">$ 100,000</span>
                                  </th>
                                  <th className={`py-2 px-3 text-center transition-colors ${selectedPackageDetail === 'kimcuong' ? 'bg-cyan-100/50 font-black' : 'bg-slate-50/30'}`}>
                                    IP4 (Kim Cương) <span className="block text-[8px] text-cyan-700 font-bold">$ 250,000</span>
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-amber-100/50 text-[10px] font-semibold text-slate-700">
                                {ELITECARE_COMPARISON_ROWS.map((row, idx) => (
                                  <tr key={idx} className="hover:bg-amber-50/10 transition-colors">
                                    <td className="py-1.5 px-3 border-r border-amber-100/65 text-slate-800 font-bold bg-slate-50/20 leading-tight">
                                      {row.category}
                                    </td>
                                    <td className={`py-1.5 px-3 text-center border-r border-amber-100/65 transition-colors ${selectedPackageDetail === 'dong' ? 'bg-amber-50/65 font-bold text-amber-950' : 'text-slate-600'}`}>
                                      {row.dong}
                                    </td>
                                    <td className={`py-1.5 px-3 text-center border-r border-amber-100/65 transition-colors ${selectedPackageDetail === 'bac' ? 'bg-slate-50 font-bold text-slate-950' : 'text-slate-600'}`}>
                                      {row.bac}
                                    </td>
                                    <td className={`py-1.5 px-3 text-center border-r border-amber-100/65 transition-colors ${selectedPackageDetail === 'vang' ? 'bg-yellow-50/65 font-bold text-yellow-950' : 'text-slate-600'}`}>
                                      {row.vang}
                                    </td>
                                    <td className={`py-1.5 px-3 text-center transition-colors ${selectedPackageDetail === 'kimcuong' ? 'bg-cyan-50/50 font-bold text-cyan-950' : 'text-slate-600'}`}>
                                      {row.kimcuong}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    ) : isAnSinh ? (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 text-xs">
                        <div className="bg-white/90 p-2.5 rounded-xl border border-white/60 shadow-2xs">
                          <span className="text-[8px] text-slate-400 font-bold block">Nội trú</span>
                          <span className="font-extrabold text-slate-800 text-xs">{'inpatientLimit' in pkg ? pkg.inpatientLimit : 0} Tr đ</span>
                        </div>
                        <div className="bg-white/90 p-2.5 rounded-xl border border-white/60 shadow-2xs">
                          <span className="text-[8px] text-slate-400 font-bold block">Ngoại trú</span>
                          <span className="font-extrabold text-slate-800 text-xs">{'outpatientLimit' in pkg ? pkg.outpatientLimit : 0} Tr đ</span>
                        </div>
                        <div className="bg-white/90 p-2.5 rounded-xl border border-white/60 shadow-2xs">
                          <span className="text-[8px] text-slate-400 font-bold block">Thai sản</span>
                          <span className="font-extrabold text-slate-800 text-xs">{'maternityLimit' in pkg ? pkg.maternityLimit : 0} Tr đ</span>
                        </div>
                        <div className="bg-white/90 p-2.5 rounded-xl border border-white/60 shadow-2xs">
                          <span className="text-[8px] text-slate-400 font-bold block">Nha khoa</span>
                          <span className="font-extrabold text-slate-800 text-xs">{'dentalLimit' in pkg ? pkg.dentalLimit : 0} Tr đ</span>
                        </div>
                        <div className="bg-white/90 p-2.5 rounded-xl border border-white/60 shadow-2xs">
                          <span className="text-[8px] text-slate-400 font-bold block">Tử vong & TN</span>
                          <span className="font-extrabold text-slate-800 text-xs">{pkg.accidentLimit} Tr đ</span>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        {'customLimits' in pkg && pkg.customLimits?.map((lim, idx) => (
                          <div key={idx} className="bg-white/90 p-2.5 rounded-xl border border-white/60 shadow-2xs">
                            <span className="text-[8px] text-slate-400 font-bold block">{lim.label}</span>
                            <span className="font-extrabold text-slate-800 text-xs">{lim.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Set Employee Counts for Each Package Level */}
              <div className="space-y-2">
                <span className="text-[10px] font-black text-slate-500 block">Số lượng cán bộ phân phối cho mỗi hạng gói:</span>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/40 backdrop-blur-md p-3.5 rounded-2xl border border-white/50">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-amber-800 block">Bronze - Gói Đồng</label>
                    <div className="flex items-center bg-white/80 border border-slate-200/60 focus-within:border-pti-blue-500 rounded-xl px-2.5 py-1.5">
                      <span className="text-slate-400 text-xs font-semibold mr-1.5">👥</span>
                      <input
                        type="number"
                        min="0"
                        value={countDong}
                        onChange={(e) => setCountDong(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-black text-right text-slate-800 outline-none bg-transparent"
                      />
                      <span className="text-slate-400 text-[10px] ml-1 font-bold">người</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-500 block">Silver - Gói Bạc</label>
                    <div className="flex items-center bg-white/80 border border-slate-200/60 focus-within:border-pti-blue-500 rounded-xl px-2.5 py-1.5">
                      <span className="text-slate-400 text-xs font-semibold mr-1.5">👥</span>
                      <input
                        type="number"
                        min="0"
                        value={countBac}
                        onChange={(e) => setCountBac(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-black text-right text-slate-800 outline-none bg-transparent"
                      />
                      <span className="text-slate-400 text-[10px] ml-1 font-bold">người</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-yellow-600 block">Gold - Gói Vàng</label>
                    <div className="flex items-center bg-white/80 border border-slate-200/60 focus-within:border-pti-blue-500 rounded-xl px-2.5 py-1.5">
                      <span className="text-slate-400 text-xs font-semibold mr-1.5">👥</span>
                      <input
                        type="number"
                        min="0"
                        value={countVang}
                        onChange={(e) => setCountVang(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-black text-right text-slate-800 outline-none bg-transparent"
                      />
                      <span className="text-slate-400 text-[10px] ml-1 font-bold">người</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-cyan-600 block">Diamond - Kim Cương</label>
                    <div className="flex items-center bg-white/80 border border-slate-200/60 focus-within:border-pti-blue-500 rounded-xl px-2.5 py-1.5">
                      <span className="text-slate-400 text-xs font-semibold mr-1.5">👥</span>
                      <input
                        type="number"
                        min="0"
                        value={countKimCuong}
                        onChange={(e) => setCountKimCuong(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-black text-right text-slate-800 outline-none bg-transparent"
                      />
                      <span className="text-slate-400 text-[10px] ml-1 font-bold">người</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Validation alert for Elitecare minimum 3 people rule */}
              {selectedProductId === 'pti-care-elite' && (
                <div className={`p-3 rounded-2xl border transition-all text-[10.5px] leading-relaxed flex items-start gap-2 ${
                  (countDong + countBac + countVang + countKimCuong) >= 3
                    ? 'bg-emerald-50/50 border-emerald-100/60 text-emerald-800'
                    : 'bg-amber-50/70 border-amber-100/60 text-amber-800'
                }`}>
                  <span className="text-sm">🏢</span>
                  <div>
                    <span className="font-extrabold block">Quy tắc Nhóm Elitecare (Tối thiểu 3 người):</span>
                    <p className="font-semibold">
                      Hiện tại bạn đang chọn tổng cộng <strong className="text-xs font-black">{(countDong + countBac + countVang + countKimCuong)}</strong> người.
                      {(countDong + countBac + countVang + countKimCuong) >= 3 ? (
                        <span> Hợp đồng đã đạt điều kiện quy định hợp đồng bảo hiểm nhóm tối thiểu của Elitecare (≥ 03 người).</span>
                      ) : (
                        <span className="text-rose-600 font-extrabold"> Vui lòng chọn tổng số lượng tối thiểu từ 03 nhân sự trở lên để đáp ứng quy định cấp đơn nhóm Elitecare.</span>
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Personnel Directory & Health Declarations */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/60 p-5 md:p-6 shadow-xl shadow-slate-200/40 space-y-4 animate-in fade-in duration-300" id="section_employee_pool">
              <div className="border-b border-slate-100/60 pb-2 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <div className="flex flex-col">
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2">
                    <span className="p-1.5 bg-pti-blue-50/80 text-pti-blue-600 rounded-lg text-xs">👥</span>
                    Mục 3: Danh sách nhân sự & khai báo sức khỏe trực tuyến
                  </h3>
                  <span className="text-[11px] text-slate-500 font-extrabold ml-9 mt-0.5">
                    ({employees.length} nhân sự thực tế)
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      const headers = "Họ và tên,Số CMND/CCCD,Ngày sinh,Quan hệ,Giới tính,Gói bảo hiểm\n";
                      const rows = employees.map(emp => `${emp.fullName},${emp.idNumber},${emp.dob},${emp.relationship || 'nhanvien'},${emp.gender},${emp.packageId}`).join("\n");
                      const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.setAttribute("href", url);
                      link.setAttribute("download", `danh_sach_nhan_vien_${Date.now()}.csv`);
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-black shadow-xs hover:shadow-sm transition-all cursor-pointer flex items-center gap-1"
                  >
                    📥 Tải danh sách nhân viên
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const csvContent = "Họ và tên,Số CMND/CCCD,Ngày sinh,Quan hệ,Giới tính,Gói bảo hiểm\nNguyễn Văn A,001095012345,1990-01-01,nhanvien,Nam,dong\nTrần Thị B,002096054321,1992-05-15,vo_chong,Nữ,bac";
                      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.setAttribute("href", url);
                      link.setAttribute("download", "file_excel_mau.csv");
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-[10px] font-black shadow-2xs hover:shadow-xs transition-all cursor-pointer flex items-center gap-1"
                  >
                    📄 File Excel mẫu
                  </button>
                </div>
              </div>

              {/* Add New Staff Form Card */}
              <form onSubmit={handleAddEmployee} className="p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 space-y-3">
                <div className="text-[10px] font-black text-slate-500 flex items-center gap-1">
                  <UserPlus size={14} className="text-pti-blue-600" />
                  Thêm cán bộ nhân viên mới vào danh sách bảo hiểm
                </div>
                
                {/* Personal Information & OCR upload as in the attached image */}
                <div className="pt-2 border-t border-slate-100/40 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-slate-800 font-display">Thông tin cá nhân</h4>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-600">
                        Người được bảo hiểm đầu tiên là bên mua bảo hiểm
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsFirstInsuredBuyer(!isFirstInsuredBuyer)}
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors focus:outline-none cursor-pointer ${
                          isFirstInsuredBuyer ? 'bg-emerald-600' : 'bg-slate-300'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white shadow-xs transform transition-transform ${
                            isFirstInsuredBuyer ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Upload Boxes Container */}
                  <div className="grid grid-cols-1 gap-4">
                    {/* Card 1: CCCD/CMND */}
                    <div 
                      onClick={() => {
                        setIsScanningRAG(true);
                        setCccdUploaded(true);
                        setTimeout(() => {
                          setNewEmpName('Phạm Mai Anh');
                          setNewEmpIdNum('038198004567');
                          setNewEmpDob('1998-08-25');
                          setNewEmpGender('Nữ');
                          setIsScanningRAG(false);
                          setRagStatus('prefilled');
                        }, 900);
                      }}
                      className="border-2 border-dashed border-emerald-600/30 hover:border-emerald-600 bg-emerald-50/5 hover:bg-emerald-50/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all space-y-2 group shadow-2xs"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <CreditCard size={24} className="text-emerald-600" />
                      </div>
                      <span className="text-xs font-extrabold text-slate-700 group-hover:text-emerald-800 transition-colors">
                        {cccdUploaded ? '✓ Đã tải ảnh Mặt trước CCCD/CMND' : 'Tải hoặc kéo thả ảnh Mặt trước CCCD/CMND'}
                      </span>
                      {cccdUploaded && (
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          cccd_mat_truoc.jpg (942 KB)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* OCR system auto prefill banner */}
                  {showOcrBanner && (
                    <div className="flex items-center justify-between bg-emerald-50/80 border border-emerald-100/60 rounded-xl px-4 py-2.5 text-[11px] text-emerald-800 font-bold animate-in fade-in duration-200">
                      <div className="flex items-center gap-2">
                        <span className="text-xs">ℹ️</span>
                        <span>Vui lòng cung cấp ảnh chụp CCCD/CMND, hệ thống sẽ tự động điền thông tin giúp Quý khách</span>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => setShowOcrBanner(false)}
                        className="text-emerald-600 hover:text-emerald-800 font-bold px-1 rounded hover:bg-emerald-100/50 transition-colors cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400">Họ và tên nhân viên</span>
                    <input
                      type="text"
                      required
                      value={newEmpName}
                      onChange={(e) => {
                        setNewEmpName(e.target.value);
                        if (ragStatus === 'prefilled') {
                          setRagStatus('none');
                        }
                      }}
                      placeholder="Nguyễn Văn A..."
                      className="w-full bg-white/70 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-3 text-xs font-semibold outline-none"
                    />
                  </div>
                  
                  <div className="space-y-1 relative">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-slate-400">Số CMND/CCCD</span>
                      {isScanningRAG && (
                        <span className="text-[8px] text-pti-blue-600 font-extrabold flex items-center gap-1 animate-pulse">
                          🌀 Đang truy vấn RAG...
                        </span>
                      )}
                      {ragStatus === 'prefilled' && (
                        <span className="text-[8px] text-emerald-600 font-extrabold flex items-center gap-0.5">
                          ✨ Khớp liên kết RAG
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      required
                      value={newEmpIdNum}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNewEmpIdNum(val);
                        if (val.length === 12) {
                          setIsScanningRAG(true);
                          setTimeout(() => {
                            let mockName = 'Phạm Mai Anh';
                            let mockDob = '1996-05-20';
                            let mockGender: 'Nam' | 'Nữ' = 'Nữ';

                            if (val === '001095012345') {
                              mockName = 'Nguyễn Văn Hùng';
                              mockDob = '1995-04-12';
                              mockGender = 'Nam';
                            } else if (val === '038198004567') {
                              mockName = 'Lê Thị Mai';
                              mockDob = '1998-08-25';
                              mockGender = 'Nữ';
                            } else if (val === '001089007890') {
                              mockName = 'Trần Minh Quang';
                              mockDob = '1989-11-03';
                              mockGender = 'Nam';
                            } else if (val === '079192003456') {
                              mockName = 'Phạm Thanh Thảo';
                              mockDob = '1992-06-15';
                              mockGender = 'Nữ';
                            } else if (val === '001078009876') {
                              mockName = 'Hoàng Quốc Trung';
                              mockDob = '1978-01-20';
                              mockGender = 'Nam';
                            } else {
                              const names = ['Nguyễn Thị Hồng', 'Trần Hoàng Bách', 'Phan Văn Đức', 'Vũ Thùy Linh', 'Đặng Minh Châu'];
                              const dobs = ['1994-07-15', '1991-03-22', '1988-12-05', '1997-02-28', '1993-09-10'];
                              const genders: ('Nam'|'Nữ')[] = ['Nữ', 'Nam', 'Nam', 'Nữ', 'Nữ'];
                              const idx = Math.abs(val.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % names.length;
                              mockName = names[idx];
                              mockDob = dobs[idx];
                              mockGender = genders[idx];
                            }

                            setNewEmpName(mockName);
                            setNewEmpDob(mockDob);
                            setNewEmpGender(mockGender);
                            setIsScanningRAG(false);
                            setRagStatus('prefilled');
                          }, 800);
                        } else {
                          setRagStatus('none');
                        }
                      }}
                      placeholder="Nhập 12 số CCCD..."
                      className="w-full bg-white/70 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-3 text-xs font-semibold outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400">Ngày tháng năm sinh</span>
                    <input
                      type="date"
                      required
                      value={newEmpDob}
                      onChange={(e) => {
                        setNewEmpDob(e.target.value);
                        if (ragStatus === 'prefilled') {
                          setRagStatus('none');
                        }
                      }}
                      className="w-full bg-white/70 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1 px-2.5 text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                {ragStatus === 'prefilled' && (
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-100/50 rounded-xl text-[10px] text-emerald-800 font-extrabold flex items-center gap-1.5 animate-in slide-in-from-top-1 duration-200">
                    <span>⚡ RAG Cross-Document:</span>
                    <span>Phát hiện lịch sử bảo hiểm xe/nhà ở của CCCD này. Đã tự động điền thông tin nhân sự thành công!</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                  {/* Relationship Selector */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400">Quan hệ với chủ HĐ</span>
                    <select
                      value={newEmpRelationship}
                      onChange={(e) => {
                        const rel = e.target.value as any;
                        setNewEmpRelationship(rel);
                        if (rel !== 'con') {
                          setNewEmpIsStudying(false);
                        }
                      }}
                      className="w-full bg-white/70 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-2 text-xs font-semibold outline-none"
                    >
                      <option value="nhanvien">Cán bộ nhân viên chính</option>
                      <option value="vo_chong">Vợ/Chồng nhân viên</option>
                      <option value="con">Con hợp pháp nhân viên</option>
                    </select>
                  </div>

                  {/* Gender Selector */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400">Giới tính</span>
                    <div className="flex bg-white/70 rounded-lg border border-slate-200/60 p-0.5">
                      <button
                        type="button"
                        onClick={() => setNewEmpGender('Nam')}
                        className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${newEmpGender === 'Nam' ? 'bg-pti-blue-500 text-white' : 'text-slate-500'}`}
                      >
                        Nam
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewEmpGender('Nữ')}
                        className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${newEmpGender === 'Nữ' ? 'bg-pti-blue-500 text-white' : 'text-slate-500'}`}
                      >
                        Nữ
                      </button>
                    </div>
                  </div>

                  {/* Assigned Package */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400">Hạng gói quyền lợi</span>
                    <select
                      value={newEmpPkg}
                      onChange={(e) => setNewEmpPkg(e.target.value as any)}
                      className="w-full bg-white/70 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-2 text-xs font-semibold outline-none"
                    >
                      <option value="dong">Bronze (Gói Đồng)</option>
                      <option value="bac">Silver (Gói Bạc)</option>
                      <option value="vang">Gold (Gói Vàng)</option>
                      <option value="kimcuong">Diamond (Kim Cương)</option>
                    </select>
                  </div>

                  {/* Renew status */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400">Trạng thái hồ sơ</span>
                    <select
                      value={newEmpStatus}
                      onChange={(e) => setNewEmpStatus(e.target.value as any)}
                      className="w-full bg-white/70 border border-slate-200/60 focus:border-pti-blue-500 rounded-lg py-1.5 px-2 text-xs font-semibold outline-none"
                    >
                      <option value="KH mới">Mới gia nhập (🆕)</option>
                      <option value="KH tái tục">Tái tục liên tục (🔄)</option>
                    </select>
                  </div>
                </div>

                {newEmpRelationship === 'con' && (
                  <div className="p-2.5 bg-indigo-50/40 border border-indigo-100/50 rounded-xl flex items-center gap-2 text-[10px] text-slate-600 font-bold">
                    <input
                      type="checkbox"
                      id="is_studying_fulltime"
                      checked={newEmpIsStudying}
                      onChange={(e) => setNewEmpIsStudying(e.target.checked)}
                      className="rounded text-pti-blue-600 focus:ring-pti-blue-500 cursor-pointer h-3.5 w-3.5"
                    />
                    <label htmlFor="is_studying_fulltime" className="cursor-pointer select-none">
                      Con đang học khóa dài hạn & chưa kết hôn (Áp dụng khi độ tuổi từ 18 - 24 tuổi)
                    </label>
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white text-[10px] font-black py-2 px-6 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus size={14} /> Thêm nhân sự vào danh sách
                  </button>
                </div>
              </form>

              {/* Scrollable list of employees with direct inline questionnaire */}
              <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                {employees.map((emp) => {
                  const isExpanded = openEmployeeId === emp.id;
                  const pkg = packages.find(p => p.id === emp.packageId) || packages[0];

                  return (
                    <div key={emp.id} className="border border-white/60 rounded-2xl overflow-hidden bg-white/60 shadow-xs hover:border-slate-300 transition-all">
                      
                      {/* Accordion header */}
                      <div 
                        onClick={() => setOpenEmployeeId(isExpanded ? null : emp.id)}
                        className="flex items-center justify-between p-3 cursor-pointer gap-2 bg-white/40 hover:bg-white/70 transition-all"
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-pti-blue-50 text-pti-blue-600 font-extrabold text-xs flex items-center justify-center">
                            {getInitials(emp.fullName)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              {emp.fullName}
                              <span className={`px-1.5 py-0.5 text-[8px] font-extrabold rounded-md ${emp.status === 'KH mới' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                {emp.status}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                              CCCD: {emp.idNumber} • Sinh: {emp.dob} • Giới: {emp.gender}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 rounded text-[9px] font-extrabold uppercase">
                            {pkg.name.replace('🥉 ', '').replace('🥈 ', '').replace('🥇 ', '').replace('💎 ', '')}
                          </span>
                          <span className={`px-2 py-0.5 text-[9px] font-black rounded-lg flex items-center gap-0.5 border ${
                            emp.healthDeclared 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
                              : 'bg-amber-50 text-amber-700 border-amber-200/60 animate-pulse'
                          }`}>
                            {emp.healthDeclared ? '✓ Khai báo sạch' : '⚠️ Chờ khai báo y tế'}
                          </span>
                          {isExpanded ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                        </div>
                      </div>

                      {/* Expandable health declaration */}
                      {isExpanded && (
                        <div className="p-4 border-t border-slate-100/60 bg-white/80 backdrop-blur-md space-y-3 animate-in slide-in-from-top-1 duration-200">
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                            <Activity size={12} className="text-pti-red-500" />
                            Khai báo tình trạng sức khỏe bắt buộc (Dành cho bồi thường điện tử)
                          </div>

                          <div className="space-y-2">
                            {/* Question 1 */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center text-[11px] bg-white/45 p-2.5 rounded-xl border border-white/50">
                                <span className="text-slate-700 font-bold max-w-[420px]">
                                  1. Hiện tại đang mắc bệnh hiểm nghèo, bệnh đặc biệt, ung thư hay bệnh nền mãn tính nặng không?
                                </span>
                                <div className="flex items-center gap-3 flex-shrink-0">
                                  <label className="flex items-center gap-1.5 cursor-pointer font-extrabold text-slate-700 select-none">
                                    <input
                                      type="radio"
                                      name={`underlying-${emp.id}`}
                                      checked={emp.hasUnderlyingDisease === true}
                                      onChange={() => handleHealthAnswer(emp.id, 'underlying', true)}
                                      className="w-4 h-4 text-pti-red-600 border-slate-300 rounded-full focus:ring-pti-red-500 cursor-pointer"
                                    />
                                    <span className="text-xs">Có</span>
                                  </label>
                                  <label className="flex items-center gap-1.5 cursor-pointer font-extrabold text-slate-700 select-none">
                                    <input
                                      type="radio"
                                      name={`underlying-${emp.id}`}
                                      checked={emp.hasUnderlyingDisease === false}
                                      onChange={() => handleHealthAnswer(emp.id, 'underlying', false)}
                                      className="w-4 h-4 text-emerald-600 border-slate-300 rounded-full focus:ring-emerald-500 cursor-pointer"
                                    />
                                    <span className="text-xs">Không</span>
                                  </label>
                                </div>
                              </div>
                              {emp.hasUnderlyingDisease === true && (
                                <div className="p-3 bg-rose-50/60 border border-rose-100 rounded-xl space-y-2 animate-in slide-in-from-top-1 duration-200">
                                  <span className="text-[10px] text-rose-800 font-extrabold block">📋 CHI TIẾT TÌNH TRẠNG BỆNH NỀN:</span>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <div className="space-y-0.5">
                                      <label className="text-[9px] font-bold text-rose-700">Tên bệnh</label>
                                      <input
                                        type="text"
                                        placeholder="Ví dụ: Cao huyết áp..."
                                        value={emp.diseaseName || ''}
                                        onChange={(e) => handleDiseaseDetailField(emp.id, 'diseaseName', e.target.value)}
                                        className="w-full bg-white border border-rose-200/60 focus:border-pti-red-500 rounded-lg py-1 px-2 text-[10.5px] font-semibold text-rose-900 outline-none"
                                      />
                                    </div>
                                    <div className="space-y-0.5">
                                      <label className="text-[9px] font-bold text-rose-700">Thời gian phát hiện</label>
                                      <input
                                        type="text"
                                        placeholder="Ví dụ: Tháng 04/2024..."
                                        value={emp.discoveryTime || ''}
                                        onChange={(e) => handleDiseaseDetailField(emp.id, 'discoveryTime', e.target.value)}
                                        className="w-full bg-white border border-rose-200/60 focus:border-pti-red-500 rounded-lg py-1 px-2 text-[10.5px] font-semibold text-rose-900 outline-none"
                                      />
                                    </div>
                                    <div className="space-y-0.5">
                                      <label className="text-[9px] font-bold text-rose-700">Đang điều trị ở đâu</label>
                                      <input
                                        type="text"
                                        placeholder="Ví dụ: Bệnh viện Bạch Mai..."
                                        value={emp.treatmentPlace || ''}
                                        onChange={(e) => handleDiseaseDetailField(emp.id, 'treatmentPlace', e.target.value)}
                                        className="w-full bg-white border border-rose-200/60 focus:border-pti-red-500 rounded-lg py-1 px-2 text-[10.5px] font-semibold text-rose-900 outline-none"
                                      />
                                    </div>
                                  </div>
                                </div>
                              )}
                              {selectedProductId === 'pti-care-elite' && emp.hasUnderlyingDisease === true && (
                                <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-[10px] text-rose-800 font-bold leading-relaxed">
                                  ⚠️ <strong className="font-extrabold text-rose-900">Quy định Thẩm định Elitecare:</strong> Sản phẩm từ chối nhận bảo hiểm đối với người đang bị bệnh Ung thư (tại thời điểm tham gia), người bị bệnh tâm thần hoặc thương tật vĩnh viễn từ 80% trở lên. Trường hợp bệnh lý khác sẽ chuyển Hội đồng Y khoa PTI thẩm định riêng.
                                </div>
                              )}
                            </div>

                            {/* Question 2 */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center text-[11px] bg-white/45 p-2.5 rounded-xl border border-white/50">
                                <span className="text-slate-700 font-bold max-w-[420px]">
                                  2. Trong vòng 12 tháng qua có nằm viện điều trị nội trú, phẫu thuật hay thương tật nghiêm trọng nào không?
                                </span>
                                <div className="flex items-center gap-3 flex-shrink-0">
                                  <label className="flex items-center gap-1.5 cursor-pointer font-extrabold text-slate-700 select-none">
                                    <input
                                      type="radio"
                                      name={`hospitalized-${emp.id}`}
                                      checked={emp.hasHospitalized12Months === true}
                                      onChange={() => handleHealthAnswer(emp.id, 'hospitalized', true)}
                                      className="w-4 h-4 text-pti-red-600 border-slate-300 rounded-full focus:ring-pti-red-500 cursor-pointer"
                                    />
                                    <span className="text-xs">Có</span>
                                  </label>
                                  <label className="flex items-center gap-1.5 cursor-pointer font-extrabold text-slate-700 select-none">
                                    <input
                                      type="radio"
                                      name={`hospitalized-${emp.id}`}
                                      checked={emp.hasHospitalized12Months === false}
                                      onChange={() => handleHealthAnswer(emp.id, 'hospitalized', false)}
                                      className="w-4 h-4 text-emerald-600 border-slate-300 rounded-full focus:ring-emerald-500 cursor-pointer"
                                    />
                                    <span className="text-xs">Không</span>
                                  </label>
                                </div>
                              </div>
                              {emp.hasHospitalized12Months === true && (
                                <div className="p-3 bg-amber-50/60 border border-amber-100 rounded-xl space-y-2 animate-in slide-in-from-top-1 duration-200">
                                  <span className="text-[10px] text-amber-800 font-extrabold block">🏥 CHI TIẾT LỊCH SỬ NẰM VIỆN / PHẪU THUẬT:</span>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <div className="space-y-0.5">
                                      <label className="text-[9px] font-bold text-amber-700">Tên bệnh/thương tật</label>
                                      <input
                                        type="text"
                                        placeholder="Ví dụ: Phẫu thuật ruột thừa..."
                                        value={emp.hospDiseaseName || ''}
                                        onChange={(e) => handleDiseaseDetailField(emp.id, 'hospDiseaseName', e.target.value)}
                                        className="w-full bg-white border border-amber-200/60 focus:border-pti-red-500 rounded-lg py-1 px-2 text-[10.5px] font-semibold text-amber-900 outline-none"
                                      />
                                    </div>
                                    <div className="space-y-0.5">
                                      <label className="text-[9px] font-bold text-amber-700">Thời gian nằm viện</label>
                                      <input
                                        type="text"
                                        placeholder="Ví dụ: Tháng 02/2024 (5 ngày)..."
                                        value={emp.hospTime || ''}
                                        onChange={(e) => handleDiseaseDetailField(emp.id, 'hospTime', e.target.value)}
                                        className="w-full bg-white border border-amber-200/60 focus:border-pti-red-500 rounded-lg py-1 px-2 text-[10.5px] font-semibold text-amber-900 outline-none"
                                      />
                                    </div>
                                    <div className="space-y-0.5">
                                      <label className="text-[9px] font-bold text-amber-700">Nơi điều trị</label>
                                      <input
                                        type="text"
                                        placeholder="Ví dụ: Bệnh viện Việt Đức..."
                                        value={emp.hospTreatmentPlace || ''}
                                        onChange={(e) => handleDiseaseDetailField(emp.id, 'hospTreatmentPlace', e.target.value)}
                                        className="w-full bg-white border border-amber-200/60 focus:border-pti-red-500 rounded-lg py-1 px-2 text-[10.5px] font-semibold text-amber-900 outline-none"
                                      />
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Full summary text read-only */}
                          {(emp.hasUnderlyingDisease === true || emp.hasHospitalized12Months === true) && emp.diseaseDetail && (
                            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[10px] text-slate-700 font-medium">
                              <span className="font-bold text-slate-800">Tóm tắt khai báo gửi thẩm định:</span> {emp.diseaseDetail}
                            </div>
                          )}

                          {/* Detail commands */}
                          <div className="flex justify-between items-center border-t border-slate-100/60 pt-2.5 text-xs">
                            <button 
                              type="button" 
                              onClick={() => handleRemoveEmployee(emp.id, emp.packageId)} 
                              className="text-pti-red-500 hover:underline font-bold flex items-center gap-1"
                            >
                              <Trash2 size={12} /> Loại bỏ khỏi danh sách
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEmployees(employees.map(e => e.id === emp.id ? { ...e, healthDeclared: true } : e));
                                setOpenEmployeeId(null);
                              }}
                              className="px-4 py-1.5 bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white rounded-lg text-[10px] font-black transition-all cursor-pointer shadow-sm"
                            >
                              ✓ Hoàn tất và lưu khai báo
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT CHECKOUT PANEL: Occupies 4 columns of 12 (Sticky Sidebar) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            
            {/* Unified Fee Breakdown & Financial Invoice Configuration */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/60 p-5 md:p-6 shadow-xl shadow-slate-200/40 space-y-5 animate-in fade-in duration-300">
              <h4 className="text-sm font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2 border-b border-slate-100/60 pb-2.5">
                <span className="p-1.5 bg-pti-blue-50/80 text-pti-blue-600 rounded-lg text-xs">📊</span>
                Định phí bảo hiểm & cấu hình hóa đơn
              </h4>

              {/* Sub-section: Fee breakdown details */}
              <div className="space-y-3">
                <span className="text-[10px] font-black text-slate-500 block">Chi tiết định phí toàn đơn bảo hiểm:</span>
                
                <div className="space-y-2 text-xs">
                  {/* Total headcounts */}
                  <div className="flex justify-between items-center text-slate-400 font-semibold">
                    <span>Tổng số lượng nhân viên:</span>
                    <span className="text-slate-800 font-extrabold">{totalEmployeesCount} người</span>
                  </div>

                  {/* Base price premium */}
                  <div className="flex justify-between items-center text-slate-400 font-semibold">
                    <span>Phí bảo hiểm gốc (Miễn VAT):</span>
                    <span className="text-slate-800 font-extrabold">{formatCurrency(totalBasePremium)}</span>
                  </div>

                  {/* Commercial Discount */}
                  <div className="flex justify-between items-center text-emerald-600 font-semibold">
                    <span className="flex items-center gap-1.5">
                      Chiết khấu thương mại:
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={discountPercent}
                        onChange={(e) => setDiscountPercent(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                        className="w-9 bg-white/70 text-slate-800 text-center rounded-md font-extrabold text-xs py-0.5 border border-slate-200 outline-none"
                      />
                      %
                    </span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>

                  {/* Agent Commission */}
                  <div className="flex justify-between items-center text-indigo-600 font-semibold border-b border-slate-100/60 pb-2.5">
                    <span className="flex items-center gap-1">
                      Thù lao khai thác ({user.role}):
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={commissionPercent}
                        onChange={(e) => setCommissionPercent(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                        className="w-9 bg-white/70 text-indigo-800 text-center rounded-md font-extrabold text-xs py-0.5 border border-slate-200 outline-none"
                      />
                      %
                    </span>
                    <span>+{formatCurrency(sellerCommissionAmount)}</span>
                  </div>

                  {/* Total customer premium */}
                  <div className="flex justify-between items-center pt-1">
                    <span className="font-extrabold text-slate-800 text-[11px]">Khách hàng thanh toán:</span>
                    <span className="font-black text-pti-red-500 text-base">{formatCurrency(totalCustomerPremium)}</span>
                  </div>

                  {/* Total net payment to bank */}
                  <div className="p-3 bg-amber-50/50 backdrop-blur-md border border-amber-200/50 rounded-2xl space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-black text-amber-900 text-[10px]">Số tiền ròng phải nộp (Đã trừ thù lao):</span>
                      <span className="font-black text-amber-950 text-sm">{formatCurrency(totalSellerPremium)}</span>
                    </div>
                    <p className="text-[9px] text-amber-700 font-medium leading-relaxed">
                      * Cán bộ giữ lại thù lao trực tiếp <strong>{commissionPercent}%</strong> và chỉ thanh toán số tiền ròng này về tài khoản công ty PTI.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sub-section Divider */}
              <div className="border-t border-slate-100/60 my-2" />

              {/* Sub-section: VAT Invoice preference */}
              <div className="space-y-3">
                <span className="text-[10px] font-black text-slate-500 block">Cấu hình xuất hóa đơn tài chính (VAT):</span>

                <div className="grid grid-cols-3 gap-1.5">
                  <div
                    onClick={() => setInvoice({ ...invoice, paymentType: 'immediately' })}
                    className={`cursor-pointer border rounded-xl p-2 text-center transition-all ${
                      invoice.paymentType === 'immediately' 
                        ? 'border-pti-blue-500 bg-pti-blue-50/40 shadow-sm' 
                        : 'border-white/40 bg-white/50 hover:border-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold text-slate-800 block">Thanh toán ròng</span>
                    <span className="text-[8px] text-slate-400 mt-0.5 block">Không VAT gốc</span>
                  </div>

                  <div
                    onClick={() => setInvoice({ ...invoice, paymentType: 'invoice_buyer' })}
                    className={`cursor-pointer border rounded-xl p-2 text-center transition-all ${
                      invoice.paymentType === 'invoice_buyer' 
                        ? 'border-pti-blue-500 bg-pti-blue-50/40 shadow-sm' 
                        : 'border-white/40 bg-white/50 hover:border-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold text-slate-800 block">HĐ bên mua</span>
                    <span className="text-[8px] text-slate-400 mt-0.5 block">Xuất cho DN mua</span>
                  </div>

                  <div
                    onClick={() => setInvoice({ ...invoice, paymentType: 'invoice_insured' })}
                    className={`cursor-pointer border rounded-xl p-2 text-center transition-all ${
                      invoice.paymentType === 'invoice_insured' 
                        ? 'border-pti-blue-500 bg-pti-blue-50/40 shadow-sm' 
                        : 'border-white/40 bg-white/50 hover:border-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold text-slate-800 block">Phân rã cá nhân</span>
                    <span className="text-[8px] text-slate-400 mt-0.5 block">Tách từng cá nhân</span>
                  </div>
                </div>

                {invoice.paymentType === 'invoice_buyer' && (
                  <div className="p-3 bg-white/40 backdrop-blur-md rounded-xl border border-white/50 space-y-2 text-[10px] animate-in fade-in duration-200">
                    <div className="space-y-0.5">
                      <span className="font-extrabold text-slate-400 text-[8px]">Tên đơn vị nhận hóa đơn</span>
                      <input 
                        type="text"
                        value={invoice.buyerName}
                        onChange={(e) => setInvoice({ ...invoice, buyerName: e.target.value })}
                        className="w-full bg-white/80 border border-slate-200/60 rounded-lg py-1 px-2 font-bold text-slate-800 outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <span className="font-extrabold text-slate-400 text-[8px]">Mã số thuế VAT</span>
                        <input 
                          type="text"
                          value={invoice.taxCode}
                          onChange={(e) => setInvoice({ ...invoice, taxCode: e.target.value })}
                          className="w-full bg-white/80 border border-slate-200/60 rounded-lg py-1 px-2 font-bold text-slate-800 outline-none"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-extrabold text-slate-400 text-[8px]">Địa chỉ hóa đơn</span>
                        <input 
                          type="text"
                          value={invoice.address}
                          onChange={(e) => setInvoice({ ...invoice, address: e.target.value })}
                          className="w-full bg-white/80 border border-slate-200/60 rounded-lg py-1 px-2 font-semibold text-slate-800 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Electronic Secure Payment Section */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/60 p-5 shadow-xl shadow-slate-200/40 space-y-4 animate-in fade-in duration-300">
              <h4 className="text-sm font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2 border-b border-slate-100/60 pb-2.5">
                <span className="p-1.5 bg-pti-blue-50/80 text-pti-blue-600 rounded-lg text-xs">🔒</span>
                Cổng thanh toán điện tử bảo mật
              </h4>

              {/* Payment selector */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('qr')}
                  className={`py-2 px-3 rounded-xl text-[10px] font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    paymentMethod === 'qr' 
                      ? 'bg-pti-blue-50/75 text-pti-blue-600 border-pti-blue-300 shadow-xs' 
                      : 'bg-white/50 text-slate-500 border-white/40 hover:bg-slate-50/60'
                  }`}
                >
                  📲 Quét mã QR
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank')}
                  className={`py-2 px-3 rounded-xl text-[10px] font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    paymentMethod === 'bank' 
                      ? 'bg-pti-blue-50/75 text-pti-blue-600 border-pti-blue-300 shadow-xs' 
                      : 'bg-white/50 text-slate-500 border-white/40 hover:bg-slate-50/60'
                  }`}
                >
                  🏦 Chuyển khoản
                </button>
              </div>

              {/* QR payment simulated display */}
              {paymentMethod === 'qr' && (
                <div className="space-y-3.5 animate-in fade-in duration-200">
                  <div className="p-3 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 bg-white/40 backdrop-blur-sm">
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-900 text-[8px] font-extrabold rounded uppercase tracking-wider flex items-center gap-1">
                      <Clock size={10} className="animate-spin text-amber-700" />
                      Mã QR hiệu lực: {formatTime(timerCount)}
                    </span>

                    {/* QR block code representation */}
                    <div className="w-40 h-40 bg-white border border-slate-200 rounded-2xl p-2 flex flex-col justify-between shadow-xs relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-red-500 to-indigo-600" />
                      <div className="flex justify-between items-center text-[7px] font-bold text-slate-500">
                        <span>VIETQR</span>
                        <span>PTI PAY</span>
                      </div>
                      
                      <div className="w-24 h-24 bg-slate-100 mx-auto rounded-lg flex items-center justify-center border border-slate-200 relative">
                        <div className="absolute inset-1 bg-[radial-gradient(#000_18%,transparent_18%)] bg-[length:5px_5px] opacity-80" />
                        <div className="absolute top-1 left-1 w-4 h-4 border-t border-l border-slate-900" />
                        <div className="absolute top-1 right-1 w-4 h-4 border-t border-r border-slate-900" />
                        <div className="absolute bottom-1 left-1 w-4 h-4 border-b border-l border-slate-900" />
                        <div className="absolute bottom-1 right-1 w-4 h-4 border-b border-r border-slate-900" />
                        <div className="relative z-10 w-6 h-6 rounded bg-pti-red-500 text-white font-black text-[7px] flex items-center justify-center shadow-md border border-white">
                          PTI
                        </div>
                      </div>

                      <div className="text-[7px] text-slate-400 font-bold tracking-widest uppercase">Quét tự động ghi nhận tức thì</div>
                    </div>

                    <div className="text-center text-[10px]">
                      <span className="text-slate-400 block font-semibold">Số tiền thanh toán ròng (đã khấu thù lao):</span>
                      <span className="text-sm font-black text-slate-800">{formatCurrency(totalSellerPremium)}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Direct Bank specifications */}
              {paymentMethod === 'bank' && (
                <div className="space-y-2 bg-white/40 backdrop-blur-md p-3 rounded-2xl border border-white/50 text-[11px] animate-in fade-in duration-200">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                    <span className="text-slate-400 font-semibold">Ngân hàng thụ hưởng:</span>
                    <span className="font-extrabold text-slate-800">LPBank (Bưu điện Liên Việt)</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                    <span className="text-slate-400 font-semibold">Số tài khoản:</span>
                    <span className="font-extrabold text-slate-800 flex items-center gap-1">
                      99981203912
                      <button 
                        type="button"
                        onClick={() => handleCopyToClipboard('99981203912')}
                        className="text-pti-blue-600 hover:text-pti-blue-700"
                      >
                        <Copy size={11} />
                      </button>
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                    <span className="text-slate-400 font-semibold">Chủ tài khoản:</span>
                    <span className="font-bold text-slate-800 text-[10px] uppercase">TCT CP BẢO HIỂM BƯU ĐIỆN</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                    <span className="text-slate-400 font-semibold">Số tiền ròng (đã trừ thù lao):</span>
                    <span className="font-black text-pti-red-500">
                      {formatCurrency(totalSellerPremium)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-semibold">Nội dung chuyển khoản:</span>
                    <span className="font-extrabold text-slate-800 flex items-center gap-1">
                      PTI_EB_2026_82103
                      <button 
                        type="button"
                        onClick={() => handleCopyToClipboard('PTI_EB_2026_82103')}
                        className="text-pti-blue-600 hover:text-pti-blue-700"
                      >
                        <Copy size={11} />
                      </button>
                    </span>
                  </div>
                </div>
              )}

              {/* Term accept and declaration check */}
              <div className="flex items-start gap-2 pt-1 text-[10px] leading-normal text-slate-500">
                <input 
                  type="checkbox"
                  id="agree_terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 cursor-pointer rounded"
                />
                <label htmlFor="agree_terms" className="cursor-pointer font-medium select-none">
                  Tôi cam đoan thông tin khai báo và tình trạng sức khỏe nhân sự là hoàn toàn trung thực, tuân thủ nghiêm ngặt quy tắc bảo hiểm sức khỏe PTI Care.
                </label>
              </div>

              {/* Main Action Submit Button */}
              <button
                type="button"
                disabled={!agreeTerms}
                onClick={() => {
                  if (totalEmployeesCount === 0) {
                    alert('Vui lòng phân phối số lượng nhân sự vào các gói bảo hiểm lớn hơn 0 trước khi thanh toán!');
                    return;
                  }
                  setShowSuccessModal(true);
                }}
                className={`w-full py-3 px-4 font-black text-xs tracking-wider rounded-2xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  agreeTerms 
                    ? 'bg-gradient-to-r from-pti-blue-600 to-indigo-600 text-white hover:from-pti-blue-700 hover:to-indigo-700 hover:shadow-lg shadow-pti-blue-500/20 active:scale-98' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-350'
                }`}
              >
                <CreditCard size={15} /> Xác nhận đã thanh toán & hoàn tất cấp đơn
              </button>

              <div className="text-center">
                <p className="text-[9px] text-slate-400 font-semibold leading-normal">
                  🔒 Cổng kết nối thanh toán điện tử an toàn tuân thủ PCI-DSS • Hệ thống bồi thường trực tuyến bảo vệ 24/7
                </p>
              </div>

            </div>

          </div>

        </div>

      </main>

      {/* SUCCESS CONFIRMATION MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
          
          <div className="bg-white/95 backdrop-blur-xl rounded-[32px] border border-white/60 shadow-2xl p-6 md:p-8 max-w-[460px] w-full text-center relative z-10 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-100 shadow-sm">
              <CheckCircle2 size={38} className="animate-bounce" />
            </div>

            <h3 className="text-xl font-black text-emerald-600 tracking-tight font-display">Cấp đơn bảo hiểm thành công!</h3>
            <p className="text-[11px] text-slate-500 font-semibold mt-1 mb-4">
              Hệ thống iPTI đã ghi nhận thanh toán và phát hành đơn bảo hiểm điện tử thành công. Hợp đồng của quý khách đã có hiệu lực pháp lý tức thì.
            </p>
            
            {/* Detailed summary */}
            <div className="bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white/60 space-y-2 text-xs text-left mb-5">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Mã hợp đồng điện tử:</span>
                <span className="font-extrabold text-slate-800">PTI-EB-2026-82103</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Khách hàng bên mua:</span>
                <span className="font-extrabold text-slate-800 truncate max-w-[200px]">{survey.corporateName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Tổng nhân sự bảo vệ:</span>
                <span className="font-extrabold text-slate-800">{totalEmployeesCount} nhân viên</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Tổng phí bảo hiểm (KH nộp):</span>
                <span className="font-black text-pti-red-500">{formatCurrency(totalCustomerPremium)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200/60 pt-1.5 mt-1">
                <span className="text-slate-500 font-semibold">Hạch toán thù lao ({user.role}):</span>
                <span className="font-black text-emerald-600">+{formatCurrency(sellerCommissionAmount)} ({commissionPercent}%)</span>
              </div>
            </div>

            {/* Downloader commands */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => alert('Đã bắt đầu tải hóa đơn điện tử VAT (.pdf) & Danh sách cán bộ thụ hưởng đính kèm.')}
                className="py-2.5 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <Download size={13} className="text-slate-500" />
                Hóa đơn điện tử
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setShowSuccessModal(false);
                  onBackToHome();
                }}
                className="py-2.5 px-3 bg-gradient-to-r from-pti-blue-600 to-indigo-600 hover:from-pti-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
              >
                <Home size={13} />
                Về trang chủ
              </button>
            </div>

          </div>
        </div>
      )}

      {/* COMPREHENSIVE BENEFIT DETAILS MODAL */}
      {showBenefitModal && modalBenefitPackage && (() => {
        const benefitList = getDetailedBenefits(selectedProductId, modalBenefitPackage);
        return (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowBenefitModal(false)} />
            
            <div className="bg-white/95 backdrop-blur-xl rounded-[32px] border border-white/60 shadow-2xl p-6 md:p-7 max-w-[720px] w-full relative z-10 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
              
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] text-pti-blue-600 font-extrabold tracking-widest block uppercase mb-1">
                    Chương trình: {selectedProduct.name}
                  </span>
                  <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <span>📋</span> Chi tiết Bảng Quyền lợi: {modalBenefitPackage.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBenefitModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-all cursor-pointer"
                >
                  <ArrowLeft size={16} className="rotate-90" />
                </button>
              </div>

              {/* Sub-header info banner */}
              <div className="mt-3 p-3 bg-pti-blue-50/50 rounded-2xl border border-pti-blue-100/50 flex items-center gap-2 text-xs text-pti-blue-800 font-semibold">
                <span>🛡️</span>
                <span>
                  Phân tầng quyền lợi tối ưu cho: <strong className="text-pti-blue-900 font-black">{modalBenefitPackage.levelLabel}</strong>. Mức phí áp dụng: {formatCurrency(modalBenefitPackage.price)}/người/năm.
                </span>
              </div>

              {/* Scrollable Benefits Table Content */}
              <div className="overflow-y-auto mt-4 pr-1 flex-1 space-y-4">
                <div className="border border-slate-200/60 rounded-2xl overflow-hidden shadow-xs bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-500 uppercase tracking-wider">
                        <th className="py-3 px-4 text-center w-12">STT</th>
                        <th className="py-3 px-4">Quyền lợi bảo hiểm</th>
                        <th className="py-3 px-4 text-right w-48">Mức trách nhiệm tối đa</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px] font-semibold text-slate-700">
                      {benefitList.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-2.5 px-4 text-center font-bold text-slate-400 bg-slate-50/30 w-12">{item.id}</td>
                          <td className="py-2.5 px-4 leading-relaxed font-bold text-slate-800">{item.benefit}</td>
                          <td className="py-2.5 px-4 text-right font-black text-pti-blue-600 bg-pti-blue-50/10 w-48 leading-relaxed">
                            {item.limit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-150 text-[10px] text-slate-500 font-medium leading-relaxed">
                  <h4 className="font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <span>⚠️</span> Lưu ý quan trọng từ PTI:
                  </h4>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Thời gian chờ áp dụng đối với bệnh thông thường: 30 ngày; bệnh đặc biệt: 365 ngày.</li>
                    <li>Sử dụng dịch vụ bảo lãnh viện phí bằng thẻ bảo hiểm điện tử để không cần tạm ứng tiền viện phí.</li>
                    <li>Các hóa đơn, chứng từ y tế hợp lý sẽ được bồi thường trực tuyến siêu tốc trong vòng 5 ngày làm việc qua iPTI.</li>
                  </ul>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-slate-100 pt-4 mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowBenefitModal(false)}
                  className="py-2.5 px-6 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md hover:shadow-lg transition-all active:scale-98 cursor-pointer"
                >
                  Đóng chi tiết
                </button>
              </div>

            </div>
          </div>
        );
      })()}

    </div>
  );
}
