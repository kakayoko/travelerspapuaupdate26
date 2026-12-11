export type LocaleCode = 'id' | 'en' | 'it' | 'zh' | 'fr' | 'ru';

export type RoleSlug = 'super_admin' | 'admin' | 'guest' | 'agent';

export type PermissionKey =
  | 'manage_bookings'
  | 'manage_payments'
  | 'manage_tickets'
  | 'manage_schedules'
  | 'manage_agents'
  | 'manage_commissions'
  | 'manage_expenses'
  | 'manage_services'
  | 'manage_ebooks'
  | 'manage_articles'
  | 'manage_galleries'
  | 'manage_team'
  | 'manage_testimonials'
  | 'manage_messages'
  | 'manage_guides'
  | 'manage_languages'
  | 'manage_settings'
  | 'manage_users'
  | 'view_reports'
  | 'approve_reports'
  | 'export_data';

export type BookingStatus =
  | 'pending'
  | 'awaiting_confirmation'
  | 'confirmed'
  | 'awaiting_payment'
  | 'dp_paid'
  | 'paid'
  | 'ongoing'
  | 'completed'
  | 'rejected'
  | 'cancelled';

export type PaymentStatus =
  | 'unpaid'
  | 'awaiting_verification'
  | 'dp_received'
  | 'awaiting_settlement'
  | 'paid'
  | 'rejected'
  | 'refund_processing'
  | 'refunded';

export type PaymentKind = 'dp' | 'settlement' | 'full';

export type BookingSource = 'public' | 'guest' | 'agent' | 'admin';

export type AgentVerificationStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type TicketStatus = 'valid' | 'used' | 'cancelled' | 'invalid';

export type CommissionStatus = 'pending' | 'eligible' | 'paid' | 'cancelled';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'revision_requested';

export interface Role {
  id: number;
  name: string;
  slug: RoleSlug;
  description: string;
  permissions: PermissionKey[];
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role_id: number;
  role_slug: RoleSlug;
  permissions: PermissionKey[];
  is_active: boolean;
  has_password?: boolean;
  password_updated_at?: string;
  last_login_at?: string;
  created_at: string;
  updated_at: string;
}

export type PasswordResetRequestStatus = 'pending' | 'approved' | 'completed' | 'rejected';

export interface PasswordResetRequest {
  id: number;
  request_code: string;
  user_id?: number | null;
  user_name_matched?: string;
  user_role_slug?: RoleSlug | 'unknown';
  requester_name: string;
  email: string;
  whatsapp: string;
  account_type_hint?: 'admin' | 'agent' | 'guest' | 'super_admin';
  note: string;
  status: PasswordResetRequestStatus;
  reset_code?: string;
  approved_by?: string;
  approved_at?: string;
  expires_at?: string;
  completed_at?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
}

export interface GuestProfile {
  id: number;
  user_id: number;
  full_name: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  identity_number: string;
  address: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface AgentProfile {
  id: number;
  user_id: number;
  agent_code: string;
  agency_name: string;
  pic_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  bank_name: string;
  bank_account_number: string;
  bank_account_holder: string;
  commission_type: 'percentage' | 'fixed_per_guest';
  commission_rate: number;
  verification_status: AgentVerificationStatus;
  verified_by?: string;
  verified_at?: string;
  rejection_reason?: string;
  bank_history?: { changed_at: string; changed_by: string; summary: string }[];
  created_at: string;
  updated_at: string;
}

export interface ServiceCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
  is_active: boolean;
  translations?: Partial<Record<LocaleCode, { name: string; description?: string }>>;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: number;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  price_idr: number | null;
  price_label: string;
  location: string;
  duration_label?: string;
  meeting_point?: string;
  itinerary?: string[];
  exclusions?: string[];
  requirements?: string[];
  facilities: string[];
  additional_info: string;
  cancellation_policy: string;
  contact_whatsapp: string;
  featured_image: string;
  gallery_images: string[];
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
  translations?: Partial<Record<LocaleCode, {
    name?: string;
    category_name?: string;
    location?: string;
    short_description?: string;
    full_description?: string;
    price_label?: string;
    duration_label?: string;
    meeting_point?: string;
    itinerary?: string[];
    exclusions?: string[];
    requirements?: string[];
    facilities?: string[];
    additional_info?: string;
    cancellation_policy?: string;
  }>>;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface TripSchedule {
  id: number;
  service_id: number;
  service_name: string;
  schedule_code: string;
  departure_date: string;
  return_date: string;
  meeting_point: string;
  guide_name: string;
  adult_price_idr: number;
  child_price_idr: number;
  capacity: number;
  booked_seats: number;
  status: 'open' | 'full' | 'ongoing' | 'completed' | 'cancelled';
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface BookingParticipant {
  id: number;
  full_name: string;
  identity_type: 'KTP' | 'Paspor' | 'SIM';
  identity_number: string;
  age_group: 'adult' | 'child';
  phone?: string;
  emergency_contact?: string;
  notes?: string;
}

export interface BookingDocument {
  id: number;
  doc_type: 'ktp' | 'passport' | 'transfer_proof' | 'other';
  file_name: string;
  file_url: string;
  uploaded_by: string;
  created_at: string;
}

export interface BookingNote {
  id: number;
  booking_id: number;
  author_name: string;
  note: string;
  created_at: string;
}

export interface Booking {
  id: number;
  booking_code: string;
  service_id: number;
  service_name: string;
  schedule_id?: number | null;
  source: BookingSource;
  guest_user_id?: number | null;
  agent_id?: number | null;
  agent_name?: string;
  assigned_admin_id?: number | null;
  assigned_admin_name?: string;
  full_name: string;
  email: string;
  whatsapp: string;
  country: string;
  arrival_date: string;
  departure_date: string;
  guests_count: number;
  adults_count?: number;
  children_count?: number;
  rooms_count: number;
  special_request: string;
  payment_choice?: 'dp' | 'full';
  total_amount: number;
  dp_required_amount: number;
  paid_amount: number;
  remaining_amount: number;
  payment_status: PaymentStatus;
  status: BookingStatus;
  rejection_reason?: string;
  participants?: BookingParticipant[];
  documents?: BookingDocument[];
  notes?: BookingNote[];
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface PaymentTransaction {
  id: number;
  payment_code: string;
  booking_id: number;
  booking_code: string;
  customer_name: string;
  payment_kind: PaymentKind;
  amount: number;
  transfer_date: string;
  sender_name: string;
  bank_method: string;
  proof_url: string;
  status: 'awaiting_verification' | 'verified' | 'rejected';
  verified_by_id?: number | null;
  verified_by_name?: string;
  verified_at?: string;
  rejection_note?: string;
  correction_note?: string;
  is_locked: boolean;
  created_by_user_id?: number | null;
  created_at: string;
  updated_at: string;
}

export interface RefundRecord {
  id: number;
  refund_code: string;
  booking_id: number;
  booking_code: string;
  customer_name: string;
  amount: number;
  reason: string;
  bank_destination: string;
  status: 'processing' | 'completed' | 'rejected';
  proof_url: string;
  processed_by_name: string;
  processed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ETicket {
  id: number;
  ticket_number: string;
  booking_id: number;
  booking_code: string;
  service_name: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  departure_date: string;
  return_date: string;
  guests_count: number;
  participant_names: string[];
  payment_status: PaymentStatus;
  status: TicketStatus;
  qr_payload: string;
  meeting_point: string;
  admin_contact: string;
  terms: string;
  issued_by_name: string;
  issued_at: string;
  sent_to_guest_at?: string;
  checked_in_at?: string;
  checked_in_by?: string;
  created_at: string;
  updated_at: string;
}

export interface TicketCheckin {
  id: number;
  ticket_id: number;
  ticket_number: string;
  checked_by_user_id: number;
  checked_by_name: string;
  location_note: string;
  status: 'checked_in' | 'denied';
  checked_at: string;
}

export interface CommissionRecord {
  id: number;
  commission_code: string;
  agent_id: number;
  agent_name: string;
  booking_id: number;
  booking_code: string;
  service_name: string;
  guests_count: number;
  booking_total: number;
  commission_type: 'percentage' | 'fixed_per_guest';
  rate_applied: number;
  commission_amount: number;
  status: CommissionStatus;
  payout_id?: number | null;
  created_at: string;
  updated_at: string;
}

export interface CommissionPayout {
  id: number;
  payout_code: string;
  agent_id: number;
  agent_name: string;
  commission_ids: number[];
  total_amount: number;
  bank_name: string;
  bank_account_number: string;
  bank_account_holder: string;
  transfer_date: string;
  proof_url: string;
  paid_by_name: string;
  notes: string;
  created_at: string;
}

export interface ExpenseRecord {
  id: number;
  expense_code: string;
  category: 'boat_fuel' | 'homestay_partner' | 'guide_fee' | 'port_retribution' | 'marketing' | 'office' | 'other';
  title: string;
  service_name?: string;
  schedule_id?: number | null;
  expense_date: string;
  amount: number;
  receipt_url: string;
  notes: string;
  created_by_id: number;
  created_by_name: string;
  approval_status: ApprovalStatus;
  approved_by_name?: string;
  approval_note?: string;
  created_at: string;
  updated_at: string;
}

export interface TripReport {
  id: number;
  report_code: string;
  report_type: 'trip' | 'booking' | 'financial' | 'agent';
  title: string;
  period_label: string;
  service_name?: string;
  departure_date?: string;
  guide_name?: string;
  total_participants: number;
  total_bookings: number;
  total_revenue: number;
  total_expense: number;
  execution_status: 'scheduled' | 'ongoing' | 'completed' | 'incident';
  summary_notes: string;
  field_issues: string;
  attachment_url: string;
  created_by_id: number;
  created_by_name: string;
  approval_status: ApprovalStatus;
  is_locked: boolean;
  reviewed_by_name?: string;
  reviewed_at?: string;
  review_note?: string;
  revision_history: {
    version: number;
    actor_name: string;
    action: string;
    note: string;
    timestamp: string;
  }[];
  created_at: string;
  updated_at: string;
}

export interface NotificationItem {
  id: number;
  recipient_user_id: number | null;
  recipient_role?: RoleSlug | 'all';
  title: string;
  message: string;
  category: 'booking' | 'payment' | 'ticket' | 'commission' | 'report' | 'agent' | 'system';
  link_tab?: string;
  is_read: boolean;
  created_at: string;
}

export type EbookCurrency = 'IDR' | 'USD';
export type EbookOrderStatus = 'pending' | 'paid' | 'delivered' | 'cancelled';

export interface Ebook {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  cover_image: string;
  pdf_url: string;
  price_idr: number;
  price_usd: number;
  cta_label: string;
  external_link: string;
  sort_order: number;
  is_active: boolean;
  translations?: Partial<Record<LocaleCode, {
    title?: string;
    subtitle?: string;
    description?: string;
    cta_label?: string;
  }>>;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface EbookOrder {
  id: number;
  order_code: string;
  ebook_id: number;
  ebook_title: string;
  currency: EbookCurrency;
  unit_price: number;
  quantity: number;
  total_amount: number;
  buyer_name: string;
  buyer_email: string;
  buyer_whatsapp: string;
  notes: string;
  status: EbookOrderStatus;
  created_at: string;
  updated_at: string;
}

export interface TravelGuideStep {
  id: number;
  step_number: number;
  title: string;
  summary: string;
  content: string;
  details: { label: string; value: string }[];
  is_active: boolean;
  sort_order: number;
  translations?: Partial<Record<LocaleCode, {
    title?: string;
    summary?: string;
    content?: string;
    details?: { label: string; value: string }[];
  }>>;
  updated_at: string;
}

export interface ArticleCategory {
  id: number;
  name: string;
  slug: string;
  translations?: Partial<Record<LocaleCode, { name?: string }>>;
  created_at: string;
  updated_at: string;
}

export interface Article {
  id: number;
  category_id: number;
  category_name?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  author_name: string;
  tags: string[];
  status: 'draft' | 'published' | 'scheduled';
  published_at: string;
  seo_title: string;
  meta_description: string;
  translations?: Partial<Record<LocaleCode, {
    title?: string;
    category_name?: string;
    excerpt?: string;
    content?: string;
    tags?: string[];
  }>>;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface TeamMember {
  id: number;
  name: string;
  role_title: string;
  bio: string;
  photo: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  whatsapp: string;
  sort_order: number;
  is_active: boolean;
  translations?: Partial<Record<LocaleCode, {
    role_title?: string;
    bio?: string;
  }>>;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  location: string;
  caption: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
  translations?: Partial<Record<LocaleCode, {
    title?: string;
    location?: string;
    caption?: string;
  }>>;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: number;
  guest_name: string;
  origin_country: string;
  service_visited: string;
  rating: number;
  quote: string;
  consent_verified: boolean;
  is_published: boolean;
  visit_date: string;
  translations?: Partial<Record<LocaleCode, {
    quote?: string;
    origin_country?: string;
  }>>;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  whatsapp: string;
  subject: string;
  message: string;
  is_read: boolean;
  admin_reply_note: string;
  replied_by?: string;
  replied_at?: string;
  created_at: string;
  updated_at: string;
}

export interface NavMenuItem {
  id: string;
  label_key: string;
  custom_label?: string;
  path: string;
  is_active: boolean;
}

export interface PaymentBankAccount {
  id: string;
  bank_name: string;
  account_number: string;
  account_holder: string;
  is_active: boolean;
}

export interface WebsiteSettings {
  site_name: string;
  site_tagline: string;
  site_description: string;
  logo_url: string;
  favicon_url: string;
  hero_image: string;
  dampier_image: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  whatsapp_number: string;
  whatsapp_link: string;
  email: string;
  address: string;
  operating_hours: string;
  youtube_url: string;
  youtube_embed_id: string;
  youtube_videos: { id: string; title: string; duration: string }[];
  google_maps_reviews_url: string;
  google_maps_embed_url: string;
  instagram_url: string;
  facebook_url: string;
  seo_default_title: string;
  seo_default_description: string;
  footer_description: string;
  footer_copyright: string;
  privacy_policy: string;
  terms_conditions: string;
  navbar_items: NavMenuItem[];
  payment_banks?: PaymentBankAccount[];
  min_dp_percentage?: number;
  settlement_deadline_days?: number;
  booking_code_prefix?: string;
  default_agent_commission_type?: 'percentage' | 'fixed_per_guest';
  default_agent_commission_rate?: number;
  ticket_terms?: string;
  translations?: Partial<Record<LocaleCode, {
    address?: string;
    operating_hours?: string;
    footer_description?: string;
    footer_copyright?: string;
    privacy_policy?: string;
    terms_conditions?: string;
    youtube_titles?: Record<string, string>;
  }>>;
  visitor_count: number;
  updated_at: string;
}

export interface ActivityLog {
  id: number;
  user_id: number | null;
  user_name: string;
  user_role?: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details: string;
  before_data?: string;
  after_data?: string;
  ip_address: string;
  created_at: string;
}

export type TranslationOverrides = Partial<Record<LocaleCode, Record<string, string>>>;

export interface FinancialSummary {
  gross_booking_value: number;
  verified_cash_in: number;
  dp_cash_in: number;
  settlement_cash_in: number;
  outstanding_receivables: number;
  approved_expenses: number;
  pending_expenses: number;
  total_commissions: number;
  paid_commissions: number;
  unpaid_commissions: number;
  completed_refunds: number;
  net_operating_profit: number;
}

export interface DashboardStats {
  total_bookings: number;
  new_bookings: number;
  pending_bookings: number;
  awaiting_payment_bookings: number;
  dp_bookings: number;
  confirmed_bookings: number;
  paid_bookings: number;
  ongoing_trips: number;
  upcoming_trips: number;
  completed_bookings: number;
  rejected_bookings: number;
  cancelled_bookings: number;
  total_guests: number;
  total_agents: number;
  pending_agents: number;
  total_tickets: number;
  pending_reports: number;
  pending_payments_count: number;
  total_services: number;
  total_articles: number;
  total_visitors: number;
  unread_messages: number;
  financial: FinancialSummary;
  monthly_bookings: { month: string; count: number; revenue: number }[];
  monthly_payments: { month: string; dp: number; settlement: number }[];
  agent_performance: { agent_name: string; bookings: number; revenue: number; commission: number }[];
  popular_services: { name: string; count: number; revenue: number }[];
  bookings_by_status: { status: BookingStatus; count: number }[];
}
