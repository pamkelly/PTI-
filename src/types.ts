/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'CA' | 'ICA' | 'CR';

export interface UserProfile {
  username: string;
  fullName: string;
  role: UserRole;
  employeeCode: string;
  branch: string;
  phone: string;
  email: string;
  avatarUrl?: string;
}

export interface InsurancePackage {
  id: 'dong' | 'bac' | 'vang' | 'kimcuong';
  name: string;
  levelLabel: string;
  price: number; // Price per person per year
  inpatientLimit: number; // Triệu VND
  outpatientLimit: number; // Triệu VND
  maternityLimit: number; // Triệu VND
  dentalLimit: number; // Triệu VND
  accidentLimit: number; // Triệu VND
  color: string;
  borderColor: string;
  bgSelected: string;
}

export interface EmployeeInsured {
  id: string;
  fullName: string;
  idNumber: string;
  dob: string;
  gender: 'Nam' | 'Nữ';
  role: string; // "Nhân viên phổ thông", "Trưởng phòng", etc.
  packageId: 'dong' | 'bac' | 'vang' | 'kimcuong';
  status: 'KH mới' | 'KH tái tục' | 'KH tái tục không liên tục';
  healthDeclared: boolean;
  // Health questionnaire
  hasUnderlyingDisease: boolean | null; // Có bệnh nền
  hasHospitalized12Months: boolean | null; // Nằm viện trong 12 tháng qua
  hasSpecialTreatment: boolean | null; // Có đang điều trị đặc biệt
  diseaseDetail: string;
  diseaseName?: string;
  discoveryTime?: string;
  treatmentPlace?: string;
  hospDiseaseName?: string;
  hospTime?: string;
  hospTreatmentPlace?: string;
}

export interface SurveyInfo {
  corporateName: string;
  taxCode: string;
  industry: string;
  employeeCount: number;
  averageAge: string;
  startDate: string;
  endDate: string;
  contractType: 'Hợp đồng mới' | 'Tái tục liên tục' | 'Tái tục không liên tục';
  coverageArea: 'Trong lãnh thổ Việt Nam' | 'Toàn cầu (trừ Mỹ & Canada)' | 'Toàn cầu';
  packageGroup: string;
  includeDependents: 'Không' | 'Vợ/Chồng' | 'Vợ/Chồng + Con';
}

export interface InvoiceInfo {
  paymentType: 'immediately' | 'invoice_buyer' | 'invoice_insured';
  buyerName: string;
  taxCode: string;
  address: string;
  email: string;
}

export interface InsuranceContract {
  contractNumber: string;
  buyerName: string;
  packageName: string;
  startDate: string;
  endDate: string;
  totalPremium: number;
  status: 'Active' | 'Pending' | 'Expired';
  employeeCount: number;
}
