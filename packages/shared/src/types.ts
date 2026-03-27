import type {
  UserRole,
  ReservationStatus,
  OrderStatus,
  OrderType,
} from './enums';

export interface UserDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface MenuCategoryDto {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
  imageUrl?: string;
}

export interface MenuItemDto {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  salePrice?: number;
  imageUrl?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  allergens: string[];
  calories?: number;
  prepTimeMin?: number;
  categoryId: string;
  category?: MenuCategoryDto;
}

export interface ReservationDto {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  partySize: number;
  reservationDate: string;
  reservationTime: string;
  status: ReservationStatus;
  specialRequests?: string;
  createdAt: string;
}

export interface OrderItemDto {
  id: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  notes?: string;
  menuItemId: string;
  menuItem?: MenuItemDto;
}

export interface OrderDto {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  type: OrderType;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  total: number;
  notes?: string;
  items: OrderItemDto[];
  createdAt: string;
}

export interface ContactSubmissionDto {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface ReviewDto {
  id: string;
  authorName: string;
  rating: number;
  title?: string;
  body: string;
  isApproved: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}
