
export enum UserRole {
  CLIENT = 'CLIENT',
  FREELANCER = 'FREELANCER',
  ADMIN = 'ADMIN'
}

export enum FreelancerStatus {
  DRAFT = 'DRAFT',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum ServiceStatus {
  DRAFT = 'DRAFT',
  PENDING_REVIEW = 'PENDING_REVIEW',
  PUBLISHED = 'PUBLISHED',
  REJECTED = 'REJECTED',
  ARCHIVED = 'ARCHIVED'
}

export enum OrderStatus {
  WAITING_PAYMENT = 'WAITING_PAYMENT',
  VERIFYING = 'VERIFYING',
  PAID = 'PAID',
  IN_PROGRESS = 'IN_PROGRESS',
  REVISION = 'REVISION',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  freelancerStatus?: FreelancerStatus;
}

export interface FreelancerProfile {
  displayName: string;
  bio: string;
  category: string;
  skills: string[];
  bankName: string;
  bankAccount: string;
  bankAccountName: string;
}

export interface ServicePackage {
  name: string;
  price: number;
  description: string;
  deliveryTime: number;
  revisions: number;
}

export interface Service {
  id: string;
  title: string;
  freelancerName: string;
  freelancerId: string;
  category: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  thumbnail: string;
  description: string;
  status?: ServiceStatus;
  packages: {
    basic: ServicePackage;
    standard: ServicePackage;
    premium: ServicePackage;
  };
  tags?: string[];
  requirements?: string;
}

export interface Order {
  id: string;
  serviceTitle: string;
  clientName: string;
  freelancerName: string;
  status: OrderStatus;
  amount: number;
  date: string;
  rejectionReason?: string;
}
