export type RoomStatus = 'AVAILABLE' | 'BOOKED' | 'OCCUPIED' | 'MAINTENANCE';

export type BookingStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface RoomImage {
  id: string;
  roomTypeId: string;
  imageUrl: string;
  isPrimary: boolean;
}

export interface RoomType {
  id: string;
  name: string;
  slug: string;
  description: string;
  priceMonthly: number;
  size: string;
  facilities: string[];
  images: RoomImage[];
  availableCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  roomTypeId: string;
  roomType?: RoomType;
  roomNumber: string;
  floor: number;
  status: RoomStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  bookingCode: string;
  roomId: string;
  room?: Room;
  guestName: string;
  guestAddress: string;
  guestPhone: string;
  guestOccupation: string;
  moveInDate: string;
  status: BookingStatus;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePublicBookingPayload {
  roomId: string;
  guestName: string;
  guestAddress: string;
  guestPhone: string;
  guestOccupation: string;
  moveInDate: string;
}

export interface Tenant {
  id: string;
  bookingId: string | null;
  roomId: string;
  room?: Room;
  fullName: string;
  address: string;
  phone: string;
  occupation: string;
  startDate: string;
  nextDueDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SiteConfigMap {
  hero_title: string;
  hero_subtitle: string;
  whatsapp_number: string;
  kos_rules: string;
  payment_account: string;
  location_address: string;
  [key: string]: string;
}
