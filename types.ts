
export interface FeeRecord {
  id: string;
  university: string;
  course: string;
  feeType: string;
  paymentType: string;
  loanPartner: string | null;
  papOptOut: string | null;
  domicileCase: string | null;
  fullFees: number;
  finalFeesPayable: number;
  registrationFees: number;
  examinationFees: number;
  alumFees: number;
  pap: number;
  domicileDiscount: number;
  subventionPercentage: number;
  feesForCommission: number;
  period1: number;
  period2: number;
  period3: number;
  period4: number;
  period5: number;
  period6: number;
  final: number;
  loanPercentage: number | null;
}

export interface FilterState {
  university: string;
  course: string;
  loanAvailable: string;
  loanPartner: string;
  paymentType: string;
  domicileCase: string;
  papOptOut: string;
}

export interface KPIStats {
  totalUniversities: number;
  totalCourses: number;
  avgCourseFee: number;
  avgFinalPayable: number;
  loanCoverage: number;
  totalCommissionableFees: number;
}
