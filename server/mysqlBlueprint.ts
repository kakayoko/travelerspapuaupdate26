export const MYSQL_SCHEMA_SQL = `-- Travelerspapua Enterprise Travel Booking & Management System
-- MySQL 8.0 / MariaDB 10.6+ Schema (29 Tables · cPanel Ready · No Node.js Production Required)
-- Engine: InnoDB | Charset: utf8mb4_unicode_ci

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1. roles
CREATE TABLE roles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(60) NOT NULL UNIQUE,
  description VARCHAR(255) NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. permissions
CREATE TABLE permissions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. users
CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  role_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  phone VARCHAR(40) NULL,
  password VARCHAR(255) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at TIMESTAMP NULL,
  remember_token VARCHAR(100) NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL,
  INDEX idx_users_role_active (role_id, is_active),
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. role_permissions
CREATE TABLE role_permissions (
  role_id BIGINT UNSIGNED NOT NULL,
  permission_id BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (role_id, permission_id),
  CONSTRAINT fk_rp_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  CONSTRAINT fk_rp_perm FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. guest_profiles
CREATE TABLE guest_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(40) NULL,
  country VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  identity_number VARCHAR(80) NULL,
  address TEXT NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_guest_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. agent_profiles
CREATE TABLE agent_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  agent_code VARCHAR(40) NOT NULL UNIQUE,
  agency_name VARCHAR(180) NOT NULL,
  pic_name VARCHAR(150) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  address TEXT NOT NULL,
  city VARCHAR(120) NOT NULL,
  province VARCHAR(120) NOT NULL,
  bank_name VARCHAR(100) NOT NULL,
  bank_account_number VARCHAR(80) NOT NULL,
  bank_account_holder VARCHAR(150) NOT NULL,
  commission_type ENUM('percentage','fixed_per_guest') NOT NULL DEFAULT 'percentage',
  commission_rate DECIMAL(12,2) NOT NULL DEFAULT 10.00,
  verification_status ENUM('pending','approved','rejected','suspended') NOT NULL DEFAULT 'pending',
  verified_by BIGINT UNSIGNED NULL,
  verified_at TIMESTAMP NULL,
  rejection_reason TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  INDEX idx_agent_status (verification_status),
  CONSTRAINT fk_agent_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_agent_verifier FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. admin_profiles
CREATE TABLE admin_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  staff_code VARCHAR(40) NOT NULL UNIQUE,
  division VARCHAR(100) NOT NULL DEFAULT 'Operasional Sorong & Waisai',
  whatsapp_work VARCHAR(40) NULL,
  assigned_region VARCHAR(120) NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_admin_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. trips
CREATE TABLE trips (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_slug VARCHAR(120) NOT NULL,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  location VARCHAR(191) NOT NULL,
  duration_label VARCHAR(100) NULL,
  meeting_point VARCHAR(191) NULL,
  short_description TEXT NOT NULL,
  full_description LONGTEXT NOT NULL,
  facilities JSON NULL,
  exclusions JSON NULL,
  itinerary JSON NULL,
  requirements JSON NULL,
  cancellation_policy TEXT NULL,
  featured_image VARCHAR(255) NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL,
  INDEX idx_trips_pub (is_published, is_featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. trip_schedules
CREATE TABLE trip_schedules (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  trip_id BIGINT UNSIGNED NOT NULL,
  schedule_code VARCHAR(50) NOT NULL UNIQUE,
  departure_date DATE NOT NULL,
  return_date DATE NOT NULL,
  meeting_point VARCHAR(191) NOT NULL,
  guide_name VARCHAR(150) NULL,
  capacity SMALLINT UNSIGNED NOT NULL DEFAULT 12,
  booked_seats SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('open','full','ongoing','completed','cancelled') NOT NULL DEFAULT 'open',
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  INDEX idx_sched_trip_date (trip_id, departure_date, status),
  CONSTRAINT fk_sched_trip FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. trip_prices
CREATE TABLE trip_prices (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  trip_id BIGINT UNSIGNED NOT NULL,
  schedule_id BIGINT UNSIGNED NULL,
  adult_price_idr BIGINT UNSIGNED NOT NULL DEFAULT 0,
  child_price_idr BIGINT UNSIGNED NOT NULL DEFAULT 0,
  min_dp_percentage TINYINT UNSIGNED NOT NULL DEFAULT 30,
  currency VARCHAR(10) NOT NULL DEFAULT 'IDR',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_tp_trip FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  CONSTRAINT fk_tp_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. bookings
CREATE TABLE bookings (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_code VARCHAR(40) NOT NULL UNIQUE,
  trip_id BIGINT UNSIGNED NOT NULL,
  schedule_id BIGINT UNSIGNED NULL,
  source ENUM('public','guest','agent','admin') NOT NULL DEFAULT 'public',
  guest_user_id BIGINT UNSIGNED NULL,
  agent_id BIGINT UNSIGNED NULL,
  assigned_admin_id BIGINT UNSIGNED NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL,
  whatsapp VARCHAR(40) NOT NULL,
  country VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  arrival_date DATE NOT NULL,
  departure_date DATE NOT NULL,
  guests_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  adults_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  children_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  rooms_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  payment_choice ENUM('dp','full') NOT NULL DEFAULT 'dp',
  total_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  dp_required_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  paid_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  remaining_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  payment_status ENUM('unpaid','awaiting_verification','dp_received','awaiting_settlement','paid','rejected','refund_processing','refunded') NOT NULL DEFAULT 'unpaid',
  status ENUM('pending','awaiting_confirmation','confirmed','awaiting_payment','dp_paid','paid','ongoing','completed','rejected','cancelled') NOT NULL DEFAULT 'awaiting_confirmation',
  special_request TEXT NULL,
  rejection_reason TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL,
  INDEX idx_bookings_status (status, payment_status),
  INDEX idx_bookings_agent (agent_id),
  INDEX idx_bookings_guest (guest_user_id),
  CONSTRAINT fk_bk_trip FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE RESTRICT,
  CONSTRAINT fk_bk_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_bk_guest FOREIGN KEY (guest_user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_bk_agent FOREIGN KEY (agent_id) REFERENCES agent_profiles(id) ON DELETE SET NULL,
  CONSTRAINT fk_bk_admin FOREIGN KEY (assigned_admin_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. booking_participants
CREATE TABLE booking_participants (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  identity_type ENUM('KTP','Paspor','SIM') NOT NULL DEFAULT 'KTP',
  identity_number VARCHAR(80) NULL,
  age_group ENUM('adult','child') NOT NULL DEFAULT 'adult',
  phone VARCHAR(40) NULL,
  emergency_contact VARCHAR(100) NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_bp_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. booking_documents
CREATE TABLE booking_documents (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  doc_type ENUM('ktp','passport','transfer_proof','other') NOT NULL DEFAULT 'other',
  file_name VARCHAR(255) NOT NULL,
  file_url VARCHAR(255) NOT NULL,
  uploaded_by_user_id BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NULL,
  CONSTRAINT fk_bd_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_bd_user FOREIGN KEY (uploaded_by_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. payment_methods
CREATE TABLE payment_methods (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  bank_name VARCHAR(100) NOT NULL,
  account_number VARCHAR(80) NOT NULL,
  account_holder VARCHAR(150) NOT NULL,
  instructions TEXT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. payments
CREATE TABLE payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  payment_code VARCHAR(40) NOT NULL UNIQUE,
  booking_id BIGINT UNSIGNED NOT NULL,
  payment_method_id BIGINT UNSIGNED NULL,
  payment_kind ENUM('dp','settlement','full') NOT NULL DEFAULT 'dp',
  amount BIGINT UNSIGNED NOT NULL,
  transfer_date DATE NOT NULL,
  sender_name VARCHAR(150) NOT NULL,
  bank_method VARCHAR(120) NOT NULL,
  proof_url VARCHAR(255) NULL,
  status ENUM('awaiting_verification','verified','rejected') NOT NULL DEFAULT 'awaiting_verification',
  verified_by BIGINT UNSIGNED NULL,
  verified_at TIMESTAMP NULL,
  rejection_note TEXT NULL,
  correction_note TEXT NULL,
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  INDEX idx_pay_booking_status (booking_id, status),
  CONSTRAINT fk_pay_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_pay_method FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id) ON DELETE SET NULL,
  CONSTRAINT fk_pay_verifier FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. tickets
CREATE TABLE tickets (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ticket_number VARCHAR(50) NOT NULL UNIQUE,
  booking_id BIGINT UNSIGNED NOT NULL UNIQUE,
  qr_payload VARCHAR(255) NOT NULL,
  status ENUM('valid','used','cancelled','invalid') NOT NULL DEFAULT 'valid',
  meeting_point VARCHAR(191) NOT NULL,
  admin_contact VARCHAR(100) NOT NULL,
  terms TEXT NULL,
  issued_by BIGINT UNSIGNED NULL,
  issued_at TIMESTAMP NULL,
  sent_to_guest_at TIMESTAMP NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_tkt_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_tkt_issuer FOREIGN KEY (issued_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. ticket_checkins
CREATE TABLE ticket_checkins (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ticket_id BIGINT UNSIGNED NOT NULL,
  checked_by_user_id BIGINT UNSIGNED NOT NULL,
  location_note VARCHAR(191) NULL,
  status ENUM('checked_in','denied') NOT NULL DEFAULT 'checked_in',
  checked_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_tc_ticket FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE,
  CONSTRAINT fk_tc_user FOREIGN KEY (checked_by_user_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. commission_payments
CREATE TABLE commission_payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  payout_code VARCHAR(40) NOT NULL UNIQUE,
  agent_id BIGINT UNSIGNED NOT NULL,
  total_amount BIGINT UNSIGNED NOT NULL,
  bank_name VARCHAR(100) NOT NULL,
  bank_account_number VARCHAR(80) NOT NULL,
  bank_account_holder VARCHAR(150) NOT NULL,
  transfer_date DATE NOT NULL,
  proof_url VARCHAR(255) NULL,
  paid_by BIGINT UNSIGNED NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  CONSTRAINT fk_cp_agent FOREIGN KEY (agent_id) REFERENCES agent_profiles(id) ON DELETE RESTRICT,
  CONSTRAINT fk_cp_user FOREIGN KEY (paid_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 19. commissions
CREATE TABLE commissions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  commission_code VARCHAR(40) NOT NULL UNIQUE,
  agent_id BIGINT UNSIGNED NOT NULL,
  booking_id BIGINT UNSIGNED NOT NULL UNIQUE,
  payout_id BIGINT UNSIGNED NULL,
  commission_type ENUM('percentage','fixed_per_guest') NOT NULL DEFAULT 'percentage',
  rate_applied DECIMAL(12,2) NOT NULL,
  commission_amount BIGINT UNSIGNED NOT NULL,
  status ENUM('pending','eligible','paid','cancelled') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_com_agent FOREIGN KEY (agent_id) REFERENCES agent_profiles(id) ON DELETE RESTRICT,
  CONSTRAINT fk_com_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_com_payout FOREIGN KEY (payout_id) REFERENCES commission_payments(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 20. expenses
CREATE TABLE expenses (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  expense_code VARCHAR(40) NOT NULL UNIQUE,
  schedule_id BIGINT UNSIGNED NULL,
  category ENUM('boat_fuel','homestay_partner','guide_fee','port_retribution','marketing','office','other') NOT NULL DEFAULT 'other',
  title VARCHAR(200) NOT NULL,
  expense_date DATE NOT NULL,
  amount BIGINT UNSIGNED NOT NULL,
  receipt_url VARCHAR(255) NULL,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  approved_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_exp_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_exp_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT fk_exp_approver FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 21. trip_reports
CREATE TABLE trip_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(40) NOT NULL UNIQUE,
  schedule_id BIGINT UNSIGNED NULL,
  title VARCHAR(200) NOT NULL,
  departure_date DATE NULL,
  guide_name VARCHAR(150) NULL,
  total_participants INT UNSIGNED NOT NULL DEFAULT 0,
  execution_status ENUM('scheduled','ongoing','completed','incident') NOT NULL DEFAULT 'completed',
  summary_notes TEXT NOT NULL,
  field_issues TEXT NULL,
  attachment_url VARCHAR(255) NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_tr_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_tr_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 22. booking_reports
CREATE TABLE booking_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(40) NOT NULL UNIQUE,
  period_label VARCHAR(80) NOT NULL,
  total_bookings INT UNSIGNED NOT NULL DEFAULT 0,
  confirmed_count INT UNSIGNED NOT NULL DEFAULT 0,
  cancelled_count INT UNSIGNED NOT NULL DEFAULT 0,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_br_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 23. financial_reports
CREATE TABLE financial_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(40) NOT NULL UNIQUE,
  period_label VARCHAR(80) NOT NULL,
  gross_booking_value BIGINT NOT NULL DEFAULT 0,
  verified_cash_in BIGINT NOT NULL DEFAULT 0,
  total_expenses BIGINT NOT NULL DEFAULT 0,
  total_commissions BIGINT NOT NULL DEFAULT 0,
  net_profit BIGINT NOT NULL DEFAULT 0,
  attachment_url VARCHAR(255) NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_fr_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 24. report_approvals
CREATE TABLE report_approvals (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_type ENUM('trip','booking','financial','agent','expense') NOT NULL,
  report_id BIGINT UNSIGNED NOT NULL,
  reviewer_user_id BIGINT UNSIGNED NOT NULL,
  decision ENUM('approved','rejected','revision_requested') NOT NULL,
  note TEXT NULL,
  revision_number INT UNSIGNED NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL,
  INDEX idx_ra_ref (report_type, report_id),
  CONSTRAINT fk_ra_reviewer FOREIGN KEY (reviewer_user_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 25. notifications
CREATE TABLE notifications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  recipient_user_id BIGINT UNSIGNED NULL,
  recipient_role VARCHAR(40) NULL,
  title VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  INDEX idx_notif_user (recipient_user_id, is_read),
  CONSTRAINT fk_notif_user FOREIGN KEY (recipient_user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 26. activity_logs
CREATE TABLE activity_logs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NULL,
  user_name VARCHAR(150) NOT NULL,
  user_role VARCHAR(60) NULL,
  action VARCHAR(80) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(60) NOT NULL,
  details TEXT NULL,
  before_data LONGTEXT NULL,
  after_data LONGTEXT NULL,
  ip_address VARCHAR(45) NULL,
  created_at TIMESTAMP NULL,
  INDEX idx_logs_created (created_at),
  CONSTRAINT fk_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 27. refunds
CREATE TABLE refunds (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  refund_code VARCHAR(40) NOT NULL UNIQUE,
  booking_id BIGINT UNSIGNED NOT NULL,
  amount BIGINT UNSIGNED NOT NULL,
  reason TEXT NOT NULL,
  bank_destination VARCHAR(191) NOT NULL,
  status ENUM('processing','completed','rejected') NOT NULL DEFAULT 'processing',
  proof_url VARCHAR(255) NULL,
  processed_by BIGINT UNSIGNED NULL,
  processed_at TIMESTAMP NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_ref_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_ref_user FOREIGN KEY (processed_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 28. settings
CREATE TABLE settings (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(120) NOT NULL UNIQUE,
  setting_value LONGTEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 29. file_attachments
CREATE TABLE file_attachments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  owner_user_id BIGINT UNSIGNED NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(60) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size BIGINT UNSIGNED NOT NULL DEFAULT 0,
  storage_path VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NULL,
  INDEX idx_attach_entity (entity_type, entity_id),
  CONSTRAINT fk_attach_user FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
`;

export const LARAVEL_MVC_BLUEPRINT = `app/
├── Http/
│   ├── Controllers/
│   │   ├── Auth/RegisteredUserController.php (Guest & Agent Register + Login)
│   │   ├── SuperAdmin/DashboardController.php (KPI, Charts, Approvals, Settings, Audit)
│   │   ├── Admin/BookingController.php, PaymentController.php, TicketController.php, ReportController.php
│   │   ├── Agent/AgentBookingController.php, CommissionController.php
│   │   └── Guest/GuestPortalController.php, TicketVerifyController.php
│   └── Middleware/RoleMiddleware.php (super_admin, admin, agent, guest)
├── Models/ (29 Eloquent Models matching 29 MySQL Tables with Foreign Keys)
├── Services/ (PaymentLedgerService, TicketQrService, CommissionService, FinancialSummaryService)
database/
├── migrations/ (2026_01_01_000001..000029_* matching MYSQL_SCHEMA_SQL)
└── seeders/ (RolePermissionSeeder, AdminUserSeeder, TripScheduleSeeder)
resources/views/ (Blade + Bootstrap 5 / Tailwind CSS + Chart.js CDN)
routes/web.php & routes/api.php (REST API + Sanctum/Session Auth)`;

export const CPANEL_DEPLOYMENT_GUIDE = `# Panduan Deployment Shared Hosting cPanel (Travelerspapua · Laravel + MySQL)

1. Persiapan Hosting & PHP (Tanpa Node.js di Production)
   - Pastikan cPanel memakai PHP 8.2 / 8.3 dengan ekstensi: pdo_mysql, mbstring, openssl, fileinfo, gd, curl, zip.
   - Aktifkan AutoSSL / Let's Encrypt pada domain utama.

2. Pembuatan Database MySQL (29 Tabel Terstruktur)
   - Buka cPanel -> MySQL Databases -> buat database (misal: tp_travelerspapua) & user dengan ALL PRIVILEGES.
   - Buka phpMyAdmin -> Import skema 29 tabel dari file SQL Travelerspapua (MYSQL_SCHEMA_SQL).

3. Struktur Laravel MVC di Luar public_html
   - Upload source Laravel ke /home/username/travelerspapua_app/.
   - Salin isi public/ ke /home/username/public_html/ dan arahkan index.php ke ../travelerspapua_app/vendor/autoload.php & bootstrap/app.php.
   - File .env, vendor/, dan storage/ aman di luar public_html.

4. Konfigurasi .env Produksi
   APP_NAME=Travelerspapua
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://travelerspapua.com
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=tp_travelerspapua
   DB_USERNAME=tp_user
   DB_PASSWORD=PASSWORD_KUAT_ANDA
   QUEUE_CONNECTION=database

5. Perintah Final & Cron Queue
   - php artisan key:generate
   - php artisan storage:link
   - php artisan config:cache && php artisan route:cache && php artisan view:cache
   - Cron cPanel (opsional queue): * * * * * /usr/local/bin/php /home/username/travelerspapua_app/artisan schedule:run >> /dev/null 2>&1
`;
