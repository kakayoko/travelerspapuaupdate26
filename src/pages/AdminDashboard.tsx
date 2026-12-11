import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Briefcase,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Compass,
  CreditCard,
  Eye,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  LogOut,
  Mail,
  Map,
  Menu,
  MessageSquareQuote,
  QrCode,
  Search,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { hasPermission } from '../utils/validation';
import type {
  ActivityLog,
  AgentProfile,
  Article,
  ArticleCategory,
  Booking,
  CommissionPayout,
  CommissionRecord,
  ContactMessage,
  DashboardStats,
  Ebook,
  EbookOrder,
  ETicket,
  ExpenseRecord,
  GalleryItem,
  GuestProfile,
  PasswordResetRequest,
  PaymentTransaction,
  PermissionKey,
  RefundRecord,
  Role,
  Service,
  ServiceCategory,
  TeamMember,
  Testimonial,
  TicketCheckin,
  TravelGuideStep,
  TripReport,
  TripSchedule,
  User,
} from '../types';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AgentAdminWorkspace } from '../components/admin/AgentAdminWorkspace';
import { AdminBookingsTab } from '../components/admin/AdminBookingsTab';
import {
  AdminArticlesTab,
  AdminCommunityTabs,
  AdminEbooksTab,
  AdminGuidesTab,
  AdminServicesTab,
} from '../components/admin/AdminContentTabs';
import {
  AdminBlueprintAndLogsTab,
  AdminLanguagesTab,
  AdminSettingsTab,
  AdminUsersTab,
} from '../components/admin/AdminSystemTabs';
import {
  AdminOverviewCharts,
  EMPTY_DASHBOARD_FILTERS,
  type DashboardFilterState,
} from '../components/admin/AdminOverviewCharts';
import { AdminPaymentsTab } from '../components/admin/AdminPaymentsTab';
import { AdminSchedulesTab, AdminTicketsTab } from '../components/admin/AdminTicketsSchedulesTab';
import { AdminAgentsTab, AdminApprovalsTab } from '../components/admin/AdminAgentsApprovalsTab';
import { AdminFinanceReportsTab } from '../components/admin/AdminFinanceReportsTab';
import { NotificationBell } from '../components/common/NotificationBell';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';

type TabKey =
  | 'overview'
  | 'bookings'
  | 'schedules'
  | 'payments'
  | 'tickets'
  | 'agents'
  | 'finance'
  | 'approvals'
  | 'services'
  | 'ebooks'
  | 'guides'
  | 'articles'
  | 'team'
  | 'galleries'
  | 'testimonials'
  | 'messages'
  | 'users'
  | 'languages'
  | 'settings'
  | 'logs'
  | 'cpanel';

interface SidebarItem {
  key: TabKey;
  labelKey: string;
  group: 'core' | 'operations' | 'finance' | 'content' | 'governance';
  icon: React.ComponentType<{ className?: string }>;
  perm?: PermissionKey;
  superOnly?: boolean;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { key: 'overview', labelKey: 'admin_shell.tab_overview', group: 'core', icon: BarChart3 },
  { key: 'bookings', labelKey: 'admin_shell.tab_bookings', group: 'operations', icon: CalendarCheck, perm: 'manage_bookings' },
  { key: 'schedules', labelKey: 'admin_shell.tab_schedules', group: 'operations', icon: CalendarDays, perm: 'manage_schedules' },
  { key: 'payments', labelKey: 'admin_shell.tab_payments', group: 'operations', icon: CreditCard, perm: 'manage_payments' },
  { key: 'tickets', labelKey: 'admin_shell.tab_tickets', group: 'operations', icon: QrCode, perm: 'manage_tickets' },
  { key: 'agents', labelKey: 'admin_shell.tab_agents', group: 'finance', icon: Briefcase, perm: 'manage_agents' },
  { key: 'finance', labelKey: 'admin_shell.tab_finance', group: 'finance', icon: Wallet, perm: 'view_reports' },
  { key: 'approvals', labelKey: 'admin_shell.tab_approvals', group: 'finance', icon: ClipboardCheck, superOnly: true },
  { key: 'services', labelKey: 'admin_shell.tab_services', group: 'content', icon: Layers, perm: 'manage_services' },
  { key: 'ebooks', labelKey: 'admin_shell.tab_ebooks', group: 'content', icon: BookOpen, perm: 'manage_ebooks' },
  { key: 'guides', labelKey: 'admin_shell.tab_guides', group: 'content', icon: Map, perm: 'manage_guides' },
  { key: 'articles', labelKey: 'admin_shell.tab_articles', group: 'content', icon: FileText, perm: 'manage_articles' },
  { key: 'team', labelKey: 'admin_shell.tab_team', group: 'content', icon: Users, perm: 'manage_team' },
  { key: 'galleries', labelKey: 'admin_shell.tab_galleries', group: 'content', icon: ImageIcon, perm: 'manage_galleries' },
  { key: 'testimonials', labelKey: 'admin_shell.tab_testimonials', group: 'content', icon: MessageSquareQuote, perm: 'manage_testimonials' },
  { key: 'messages', labelKey: 'admin_shell.tab_messages', group: 'content', icon: Mail, perm: 'manage_messages' },
  { key: 'users', labelKey: 'admin_shell.tab_users', group: 'governance', icon: Shield, superOnly: true },
  { key: 'languages', labelKey: 'admin_shell.tab_languages', group: 'governance', icon: Globe, perm: 'manage_languages' },
  { key: 'settings', labelKey: 'admin_shell.tab_settings', group: 'governance', icon: Settings, perm: 'manage_settings' },
  { key: 'logs', labelKey: 'admin_shell.tab_logs', group: 'governance', icon: Activity, superOnly: true },
  { key: 'cpanel', labelKey: 'admin_shell.tab_cpanel', group: 'governance', icon: Server },
];

export function AdminDashboard() {
  const { authUser, authToken, logout, navigate, data, refreshData, t } = useApp();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [mobileMenu, setMobileMenu] = useState(false);

  const [filters, setFilters] = useState<DashboardFilterState>(EMPTY_DASHBOARD_FILTERS);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [schedules, setSchedules] = useState<TripSchedule[]>([]);
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [refunds, setRefunds] = useState<RefundRecord[]>([]);
  const [tickets, setTickets] = useState<ETicket[]>([]);
  const [checkins, setCheckins] = useState<TicketCheckin[]>([]);
  const [agents, setAgents] = useState<AgentProfile[]>([]);
  const [guests, setGuests] = useState<GuestProfile[]>([]);
  const [commissions, setCommissions] = useState<CommissionRecord[]>([]);
  const [payouts, setPayouts] = useState<CommissionPayout[]>([]);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [reports, setReports] = useState<TripReport[]>([]);

  const [services, setServices] = useState<Service[]>([]);
  const [serviceCats, setServiceCats] = useState<ServiceCategory[]>([]);
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [ebookOrders, setEbookOrders] = useState<EbookOrder[]>([]);
  const [guides, setGuides] = useState<TravelGuideStep[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [articleCats, setArticleCats] = useState<ArticleCategory[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [galleries, setGalleries] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [passwordResets, setPasswordResets] = useState<PasswordResetRequest[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  // Global search
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{
    bookings: Booking[];
    tickets: ETicket[];
    agents: AgentProfile[];
    guests: GuestProfile[];
  } | null>(null);

  const fetchFilteredStats = useCallback(async (token: string, f: DashboardFilterState) => {
    const params = new URLSearchParams();
    if (f.dateFrom) params.set('dateFrom', f.dateFrom);
    if (f.dateTo) params.set('dateTo', f.dateTo);
    if (f.month) params.set('month', f.month);
    if (f.year) params.set('year', f.year);
    if (f.adminId) params.set('adminId', f.adminId);
    if (f.agentId) params.set('agentId', f.agentId);
    if (f.serviceId) params.set('serviceId', f.serviceId);
    const qs = params.toString();
    const res = await fetch(`/api/admin/stats${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const json = await res.json();
      setStats(json.stats);
    }
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!authToken || !authUser) return;
    if (authUser.role_slug !== 'super_admin' && authUser.role_slug !== 'admin') return;

    const headers = { Authorization: `Bearer ${authToken}` };
    const safeGet = async <T,>(url: string): Promise<T | null> => {
      const r = await fetch(url, { headers });
      return r.ok ? ((await r.json()) as T) : null;
    };

    const tasks: Promise<void>[] = [fetchFilteredStats(authToken, filters)];

    if (hasPermission(authUser, 'manage_bookings')) {
      tasks.push(
        safeGet<{ bookings: Booking[] }>('/api/admin/bookings').then((r) => {
          if (r) setBookings(r.bookings);
        })
      );
    }
    if (hasPermission(authUser, 'manage_schedules')) {
      tasks.push(
        safeGet<{ schedules: TripSchedule[] }>('/api/admin/schedules').then((r) => {
          if (r) setSchedules(r.schedules);
        })
      );
    }
    if (hasPermission(authUser, 'manage_payments')) {
      tasks.push(
        safeGet<{ payments: PaymentTransaction[]; refunds: RefundRecord[] }>('/api/admin/payments').then((r) => {
          if (r) {
            setPayments(r.payments);
            setRefunds(r.refunds);
          }
        })
      );
    }
    if (hasPermission(authUser, 'manage_tickets')) {
      tasks.push(
        safeGet<{ tickets: ETicket[]; checkins: TicketCheckin[] }>('/api/admin/tickets').then((r) => {
          if (r) {
            setTickets(r.tickets);
            setCheckins(r.checkins);
          }
        })
      );
    }
    if (authUser.role_slug === 'super_admin' || hasPermission(authUser, 'manage_agents')) {
      tasks.push(
        safeGet<{
          agents: AgentProfile[];
          guests: GuestProfile[];
          commissions: CommissionRecord[];
          payouts: CommissionPayout[];
        }>('/api/admin/agents').then((r) => {
          if (r) {
            setAgents(r.agents);
            setGuests(r.guests);
            setCommissions(r.commissions);
            setPayouts(r.payouts);
          }
        })
      );
    }
    if (hasPermission(authUser, 'manage_expenses')) {
      tasks.push(
        safeGet<{ expenses: ExpenseRecord[] }>('/api/admin/expenses').then((r) => {
          if (r) setExpenses(r.expenses);
        })
      );
    }
    if (hasPermission(authUser, 'view_reports')) {
      tasks.push(
        safeGet<{ reports: TripReport[] }>('/api/admin/reports').then((r) => {
          if (r) setReports(r.reports);
        })
      );
    }
    if (hasPermission(authUser, 'manage_services')) {
      tasks.push(
        safeGet<{ services: Service[]; categories: ServiceCategory[] }>('/api/admin/services').then((r) => {
          if (r) {
            setServices(r.services);
            setServiceCats(r.categories);
          }
        })
      );
    }
    if (hasPermission(authUser, 'manage_ebooks')) {
      tasks.push(
        Promise.all([
          safeGet<{ ebooks: Ebook[] }>('/api/admin/ebooks'),
          safeGet<{ orders: EbookOrder[] }>('/api/admin/ebook-orders'),
        ]).then(([r, ordRes]) => {
          if (r) setEbooks(r.ebooks);
          if (ordRes) setEbookOrders(ordRes.orders);
        })
      );
    }
    if (hasPermission(authUser, 'manage_guides')) {
      tasks.push(
        safeGet<{ guides: TravelGuideStep[] }>('/api/admin/guides').then((r) => {
          if (r) setGuides(r.guides);
        })
      );
    }
    if (hasPermission(authUser, 'manage_articles')) {
      tasks.push(
        safeGet<{ articles: Article[]; categories: ArticleCategory[] }>('/api/admin/articles').then((r) => {
          if (r) {
            setArticles(r.articles);
            setArticleCats(r.categories);
          }
        })
      );
    }
    if (hasPermission(authUser, 'manage_team')) {
      tasks.push(
        safeGet<{ team: TeamMember[] }>('/api/admin/team').then((r) => {
          if (r) setTeam(r.team);
        })
      );
    }
    if (hasPermission(authUser, 'manage_galleries')) {
      tasks.push(
        safeGet<{ galleries: GalleryItem[] }>('/api/admin/galleries').then((r) => {
          if (r) setGalleries(r.galleries);
        })
      );
    }
    if (hasPermission(authUser, 'manage_testimonials')) {
      tasks.push(
        safeGet<{ testimonials: Testimonial[] }>('/api/admin/testimonials').then((r) => {
          if (r) setTestimonials(r.testimonials);
        })
      );
    }
    if (hasPermission(authUser, 'manage_messages')) {
      tasks.push(
        safeGet<{ messages: ContactMessage[] }>('/api/admin/messages').then((r) => {
          if (r) setMessages(r.messages);
        })
      );
    }
    if (authUser.role_slug === 'super_admin') {
      tasks.push(
        Promise.all([
          safeGet<{ users: User[]; roles: Role[]; password_resets?: PasswordResetRequest[] }>('/api/admin/users'),
          safeGet<{ logs: ActivityLog[] }>('/api/admin/logs'),
        ]).then(([uRes, lRes]) => {
          if (uRes) {
            setUsers(uRes.users);
            setRoles(uRes.roles);
            setPasswordResets(uRes.password_resets || []);
          }
          if (lRes) setLogs(lRes.logs);
        })
      );
    }

    await Promise.all(tasks);
  }, [authToken, authUser, filters, fetchFilteredStats]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  useEffect(() => {
    setMobileMenu(false);
    setActiveTab('overview');
  }, [authUser?.id]);

  useEffect(() => {
    if (!authToken || !globalQuery.trim()) {
      setSearchResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/admin/search?q=${encodeURIComponent(globalQuery.trim())}`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        setSearchResults(await res.json());
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [globalQuery, authToken]);

  const handleFullRefresh = async () => {
    await Promise.all([loadAdminData(), refreshData()]);
  };

  const handleQuickIssueTicket = async (bookingId: number) => {
    if (!authToken) return;
    const res = await fetch('/api/admin/tickets/issue', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ booking_id: bookingId }),
    });
    if (res.ok) {
      await handleFullRefresh();
      setActiveTab('tickets');
    }
  };

  if (!authUser || !authToken) {
    return <AdminLogin />;
  }

  // Agents enter and operate directly inside /admin
  if (authUser.role_slug === 'agent') {
    return <AgentAdminWorkspace />;
  }

  // Isolate guests out of /admin
  if (authUser.role_slug !== 'super_admin' && authUser.role_slug !== 'admin') {
    return (
      <div className="min-h-screen bg-[#F4F8FB] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
          <div className="flex justify-end">
            <LanguageSwitcher />
          </div>
          <ShieldCheck className="w-10 h-10 text-[#1687C9] mx-auto" />
          <h1 className="text-lg font-extrabold text-[#123B67]">{t('admin_shell.isolate_title')}</h1>
          <p className="text-xs text-slate-600">{t('admin_shell.isolate_desc')}</p>
          <button
            type="button"
            onClick={() => navigate('/portal')}
            className="w-full py-2.5 rounded-xl bg-[#1687C9] text-white text-xs font-semibold cursor-pointer"
          >
            {t('admin_shell.isolate_btn')}
          </button>
        </div>
      </div>
    );
  }

  const isSuperAdmin = authUser.role_slug === 'super_admin';

  const visibleItems = SIDEBAR_ITEMS.filter((item) => {
    if (item.superOnly && !isSuperAdmin) return false;
    if (item.perm && !hasPermission(authUser, item.perm)) return false;
    return true;
  });

  const activeItem = visibleItems.find((i) => i.key === activeTab);
  const activeLabel = activeItem ? t(activeItem.labelKey) : t('nav.dashboard');
  const activeUsersCount = users.filter((u) => u.is_active).length;
  const staffUsersList = users.filter((u) => u.role_slug === 'super_admin' || u.role_slug === 'admin');

  const groupedSections: { id: SidebarItem['group']; label: string }[] = [
    { id: 'core', label: t('admin_shell.group_core') },
    { id: 'operations', label: t('admin_shell.group_operations') },
    { id: 'finance', label: t('admin_shell.group_finance') },
    { id: 'content', label: t('admin_shell.group_content') },
    { id: 'governance', label: isSuperAdmin ? t('admin_shell.group_gov_super') : t('admin_shell.group_gov_op') },
  ];

  const userInitials = authUser.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <div
      data-role-theme={isSuperAdmin ? 'super-admin' : 'operator'}
      className={`min-h-screen flex ${isSuperAdmin ? 'bg-[#F1F5F9]' : 'bg-[#F4F8FB]'}`}
    >
      {/* DESKTOP SIDEBAR — Distinct per role */}
      <aside
        className={`hidden lg:flex w-68 flex-col shrink-0 transition-colors ${
          isSuperAdmin
            ? 'bg-[#0B1526] text-white border-r border-slate-800/80'
            : 'bg-white text-[#123B67] border-r border-slate-200'
        }`}
      >
        <div
          className={`h-16 px-5 flex items-center justify-between border-b ${
            isSuperAdmin ? 'border-white/10' : 'border-slate-200/80'
          }`}
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-base font-extrabold tracking-tight cursor-pointer whitespace-nowrap"
          >
            <img
              src={data?.settings.logo_url || '/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png'}
              alt="Travelerspapua"
              className={`w-7 h-7 rounded-full p-0.5 object-contain shrink-0 ${
                isSuperAdmin ? 'bg-white' : 'bg-[#F4F8FB] border border-slate-200'
              }`}
              referrerPolicy="no-referrer"
            />
            <span className={isSuperAdmin ? 'text-white' : 'text-[#123B67]'}>Travelerspapua</span>
          </button>
        </div>

        <div
          className={`mx-3 mt-4 mb-2 px-3.5 py-2.5 rounded-xl border ${
            isSuperAdmin
              ? 'bg-white/5 border-white/10 text-sky-100'
              : 'bg-[#EFF7FC] border-sky-200/70 text-[#123B67]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {isSuperAdmin ? (
              <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
            ) : (
              <Compass className="w-4 h-4 text-[#1687C9] shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">
              {isSuperAdmin ? t('admin_shell.exec_command') : t('admin_shell.ops_desk')}
            </span>
          </div>
          <p className={`text-[11px] mt-0.5 ${isSuperAdmin ? 'text-slate-400' : 'text-slate-600'}`}>
            {isSuperAdmin ? t('admin_shell.super_auth') : t('admin_shell.op_auth')}
          </p>
        </div>

        <nav aria-label="Menu Dashboard Admin" className="flex-1 px-3 py-2 space-y-4 overflow-y-auto">
          {groupedSections.map((group) => {
            const items = visibleItems.filter((item) => item.group === group.id);
            if (items.length === 0) return null;
            return (
              <div key={group.id} className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {group.label}
                </p>
                {items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.key;
                  const pendingResetsCount = passwordResets.filter((r) => r.status === 'pending').length;
                  const badge =
                    item.key === 'payments' && stats?.pending_payments_count
                      ? stats.pending_payments_count
                      : item.key === 'approvals' && stats
                        ? stats.pending_reports + stats.pending_agents
                        : item.key === 'users'
                          ? pendingResetsCount
                          : 0;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-all duration-150 cursor-pointer ${
                        isSuperAdmin
                          ? active
                            ? 'bg-[#1687C9] text-white font-semibold shadow-sm'
                            : 'text-slate-300 hover:bg-white/8 hover:text-white font-medium'
                          : active
                            ? 'bg-[#EFF7FC] text-[#1687C9] border border-sky-200/80 font-semibold'
                            : 'text-slate-600 hover:bg-slate-100/80 hover:text-[#123B67] font-medium border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{t(item.labelKey)}</span>
                      </span>
                      {badge > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white font-mono text-[10px] font-bold shrink-0">
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className={`p-4 border-t space-y-3 text-xs ${isSuperAdmin ? 'border-white/10' : 'border-slate-200'}`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                isSuperAdmin ? 'bg-[#1687C9] text-white' : 'bg-[#123B67] text-white'
              }`}
            >
              {userInitials || 'TP'}
            </div>
            <div className="min-w-0">
              <p className={`font-semibold truncate ${isSuperAdmin ? 'text-white' : 'text-[#123B67]'}`}>
                {authUser.name}
              </p>
              <p className={`text-[11px] truncate ${isSuperAdmin ? 'text-sky-300' : 'text-slate-500'}`}>
                {isSuperAdmin ? t('admin_shell.role_super') : t('admin_shell.role_op')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold transition-colors cursor-pointer ${
              isSuperAdmin
                ? 'bg-white/10 hover:bg-rose-600/85 text-white'
                : 'bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-[#123B67]'
            }`}
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('admin_shell.logout')}</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              aria-label={t('admin_shell.open_sidebar')}
              className="lg:hidden p-2 rounded-lg text-[#123B67] hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="text-xs text-slate-500 flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className={`hidden sm:inline font-bold shrink-0 ${isSuperAdmin ? 'text-[#0B1526]' : 'text-[#1687C9]'}`}>
                {isSuperAdmin ? t('admin_shell.exec_command') : t('admin_shell.ops_desk')}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">/</span>
              <span className="font-semibold sm:font-medium text-[#123B67] truncate">{activeLabel}</span>
            </div>
          </div>

          {/* Global Search Input */}
          <div className="relative hidden md:block w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={globalQuery}
              onChange={(e) => setGlobalQuery(e.target.value)}
              placeholder={t('admin_shell.search_placeholder')}
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1687C9]"
            />
            {searchResults && globalQuery.trim() && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50 text-xs max-h-80 overflow-y-auto space-y-2">
                {searchResults.bookings.length === 0 &&
                searchResults.tickets.length === 0 &&
                searchResults.agents.length === 0 ? (
                  <p className="p-2 text-slate-500 text-center">{t('admin_shell.search_empty')}</p>
                ) : (
                  <>
                    {searchResults.bookings.map((b) => (
                      <button
                        key={`sb-${b.id}`}
                        type="button"
                        onClick={() => {
                          setActiveTab('bookings');
                          setGlobalQuery('');
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-sky-50 flex justify-between cursor-pointer"
                      >
                        <span className="font-semibold text-[#123B67] truncate">{b.full_name}</span>
                        <span className="font-mono text-[#1687C9]">{b.booking_code}</span>
                      </button>
                    ))}
                    {searchResults.tickets.map((tk) => (
                      <button
                        key={`st-${tk.id}`}
                        type="button"
                        onClick={() => {
                          setActiveTab('tickets');
                          setGlobalQuery('');
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-sky-50 flex justify-between cursor-pointer"
                      >
                        <span className="font-semibold text-emerald-700 truncate">
                          {t('portal.ticket_btn')}: {tk.guest_name}
                        </span>
                        <span className="font-mono text-slate-500">{tk.ticket_number}</span>
                      </button>
                    ))}
                    {searchResults.agents.map((a) => (
                      <button
                        key={`sa-${a.id}`}
                        type="button"
                        onClick={() => {
                          setActiveTab('agents');
                          setGlobalQuery('');
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-sky-50 flex justify-between cursor-pointer"
                      >
                        <span className="font-semibold text-[#123B67] truncate">
                          {t('admin_charts.agent')}: {a.agency_name}
                        </span>
                        <span className="font-mono text-slate-500">{a.agent_code}</span>
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
            <NotificationBell
              authToken={authToken}
              onSelectLinkTab={(tab) => setActiveTab(tab as TabKey)}
            />
            <button
              type="button"
              onClick={() => setActiveTab('tickets')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#123B67] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-[#1687C9]" />
              <span>{t('admin_shell.check_qr')}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#123B67] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sm:hidden">{t('admin_shell.web')}</span>
              <span className="hidden sm:inline">{t('admin_shell.website')}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <section key={activeTab} className="animate-tp-fade-up space-y-6">
            {activeTab === 'overview' && stats && (
              isSuperAdmin ? (
                /* ================= SUPER ADMIN EXECUTIVE COMMAND CENTER ================= */
                <div className="space-y-6">
                  <div className="rounded-2xl bg-gradient-to-br from-[#0B1526] via-[#123B67] to-[#0E4A7B] text-white p-5 sm:p-7 border border-slate-800/80 shadow-sm">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="space-y-2 max-w-2xl">
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
                          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t('admin_shell.super_badge')}</span>
                        </div>
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
                          {t('admin_shell.welcome_super').replace('{name}', authUser.name)}
                        </h1>
                        <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed">
                          {t('admin_shell.super_desc')}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
                        <div className="p-3 sm:p-3.5 rounded-xl bg-white/8 border border-white/12">
                          <span className="block text-[10px] sm:text-[11px] text-sky-200">
                            {t('admin_shell.stat_total_booking')}
                          </span>
                          <span className="font-mono text-lg sm:text-2xl font-extrabold tabular-nums text-white mt-0.5 block">
                            {stats.total_bookings}
                          </span>
                        </div>
                        <div className="p-3 sm:p-3.5 rounded-xl bg-white/8 border border-white/12">
                          <span className="block text-[10px] sm:text-[11px] text-sky-200">
                            {t('admin_shell.stat_guest_agent')}
                          </span>
                          <span className="font-mono text-lg sm:text-2xl font-extrabold tabular-nums text-sky-300 mt-0.5 block">
                            {stats.total_guests} / {stats.total_agents}
                          </span>
                        </div>
                        <div className="p-3 sm:p-3.5 rounded-xl bg-white/8 border border-white/12">
                          <span className="block text-[10px] sm:text-[11px] text-sky-200">
                            {t('admin_shell.stat_active_accounts')}
                          </span>
                          <span className="font-mono text-lg sm:text-2xl font-extrabold tabular-nums text-white mt-0.5 block">
                            {activeUsersCount}/{users.length || 4}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveTab('approvals')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1687C9] hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        <span>
                          {t('admin_shell.btn_approvals').replace('{n}', String(stats.pending_reports + stats.pending_agents))}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('payments')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>
                          {t('admin_shell.btn_verify_transfer').replace('{n}', String(stats.pending_payments_count))}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('agents')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{t('admin_shell.btn_agents_comm')}</span>
                      </button>
                    </div>
                  </div>

                  {/* Operational & Status Counters */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                    {[
                      { label: t('admin_shell.kpi_new'), value: stats.new_bookings, accent: 'text-[#123B67]' },
                      { label: t('admin_shell.kpi_awaiting_pay'), value: stats.awaiting_payment_bookings, accent: 'text-amber-600' },
                      { label: t('admin_shell.kpi_dp'), value: stats.dp_bookings, accent: 'text-[#1687C9]' },
                      { label: t('admin_shell.kpi_paid'), value: stats.paid_bookings, accent: 'text-emerald-700' },
                      { label: t('admin_shell.kpi_ongoing'), value: stats.ongoing_trips, accent: 'text-[#1687C9]' },
                      { label: t('admin_shell.kpi_completed'), value: stats.completed_bookings, accent: 'text-[#123B67]' },
                      { label: t('admin_shell.kpi_cancelled'), value: stats.cancelled_bookings, accent: 'text-rose-600' },
                      { label: t('admin_shell.kpi_guests'), value: stats.total_guests, accent: 'text-[#123B67]' },
                      { label: t('admin_shell.kpi_agents'), value: stats.total_agents, accent: 'text-[#123B67]' },
                      { label: t('admin_shell.kpi_tickets'), value: stats.total_tickets, accent: 'text-emerald-700' },
                      { label: t('admin_shell.kpi_visitors'), value: stats.total_visitors, accent: 'text-[#123B67]' },
                      { label: t('admin_shell.kpi_messages'), value: stats.unread_messages, accent: 'text-[#1687C9]' },
                    ].map((kpi) => (
                      <div key={kpi.label} className="p-4 bg-white border border-slate-200/90 rounded-2xl">
                        <p className="text-[11px] font-medium text-slate-500">{kpi.label}</p>
                        <p className={`text-2xl font-extrabold font-mono mt-1 tabular-nums ${kpi.accent}`}>
                          {kpi.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <AdminOverviewCharts
                    stats={stats}
                    filters={filters}
                    onChangeFilters={setFilters}
                    services={services}
                    agents={agents}
                    staffUsers={staffUsersList}
                    isSuperAdmin={true}
                  />
                </div>
              ) : (
                /* ================= ADMIN / OPERATOR DAILY OPERATIONS DESK ================= */
                <div className="space-y-6">
                  <div className="rounded-2xl bg-gradient-to-br from-[#EDF6FC] via-white to-[#F7FBFE] border border-sky-200/80 p-5 sm:p-6 text-[#123B67]">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#1687C9]">
                          <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t('admin_shell.op_badge')}</span>
                        </div>
                        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#123B67]">
                          {t('admin_shell.welcome_op').replace('{name}', authUser.name)}
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-xl">{t('admin_shell.op_desc')}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        {hasPermission(authUser, 'manage_bookings') && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('bookings')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-xs font-semibold cursor-pointer"
                          >
                            <CalendarCheck className="w-3.5 h-3.5" />
                            <span>{t('admin_shell.btn_incoming_bookings').replace('{n}', String(stats.pending_bookings))}</span>
                          </button>
                        )}
                        {hasPermission(authUser, 'manage_payments') && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('payments')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-[#123B67] text-xs font-semibold cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5 text-[#1687C9]" />
                            <span>{t('admin_shell.btn_verify_pay').replace('{n}', String(stats.pending_payments_count))}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                    {[
                      { label: t('admin_shell.kpi_pending_confirm'), value: stats.pending_bookings, accent: 'text-amber-600' },
                      { label: t('admin_shell.kpi_awaiting_dp'), value: stats.awaiting_payment_bookings, accent: 'text-[#123B67]' },
                      { label: t('admin_shell.kpi_dp_done'), value: stats.dp_bookings, accent: 'text-[#1687C9]' },
                      { label: t('admin_shell.kpi_paid'), value: stats.paid_bookings, accent: 'text-emerald-700' },
                      { label: t('admin_shell.kpi_upcoming'), value: stats.upcoming_trips, accent: 'text-[#1687C9]' },
                      { label: t('admin_shell.kpi_completed'), value: stats.completed_bookings, accent: 'text-[#123B67]' },
                    ].map((card) => (
                      <div key={card.label} className="p-4 bg-white border border-slate-200 rounded-2xl">
                        <p className="text-[11px] font-medium text-slate-500">{card.label}</p>
                        <p className={`text-2xl font-extrabold font-mono mt-1 tabular-nums ${card.accent}`}>
                          {card.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <AdminOverviewCharts
                    stats={stats}
                    filters={filters}
                    onChangeFilters={setFilters}
                    services={services}
                    agents={agents}
                    staffUsers={staffUsersList}
                    isSuperAdmin={false}
                  />
                </div>
              )
            )}

            {activeTab === 'bookings' && (
              <AdminBookingsTab
                bookings={bookings}
                payments={payments}
                tickets={tickets}
                banks={data?.settings.payment_banks || []}
                authToken={authToken}
                canExport={hasPermission(authUser, 'export_data')}
                onIssueTicket={hasPermission(authUser, 'manage_tickets') ? handleQuickIssueTicket : undefined}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'schedules' && (
              <AdminSchedulesTab
                schedules={schedules}
                services={services}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'payments' && (
              <AdminPaymentsTab
                payments={payments}
                refunds={refunds}
                bookings={bookings}
                banks={data?.settings.payment_banks || []}
                authToken={authToken}
                isSuperAdmin={isSuperAdmin}
                canExport={hasPermission(authUser, 'export_data')}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'tickets' && (
              <AdminTicketsTab
                tickets={tickets}
                checkins={checkins}
                bookings={bookings}
                authToken={authToken}
                isSuperAdmin={isSuperAdmin}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'agents' && (
              <AdminAgentsTab
                agents={agents}
                guests={guests}
                commissions={commissions}
                payouts={payouts}
                authToken={authToken}
                isSuperAdmin={isSuperAdmin}
                canExport={hasPermission(authUser, 'export_data')}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'finance' && (
              <AdminFinanceReportsTab
                stats={stats}
                expenses={expenses}
                reports={reports}
                services={services}
                authToken={authToken}
                isSuperAdmin={isSuperAdmin}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'approvals' && isSuperAdmin && (
              <AdminApprovalsTab
                reports={reports}
                expenses={expenses}
                agents={agents}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'services' && (
              <AdminServicesTab
                services={services}
                categories={serviceCats}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'ebooks' && (
              <AdminEbooksTab
                ebooks={ebooks}
                ebookOrders={ebookOrders}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'guides' && (
              <AdminGuidesTab guides={guides} authToken={authToken} onRefresh={handleFullRefresh} />
            )}

            {activeTab === 'articles' && (
              <AdminArticlesTab
                articles={articles}
                categories={articleCats}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {(activeTab === 'team' || activeTab === 'galleries' || activeTab === 'testimonials' || activeTab === 'messages') && (
              <AdminCommunityTabs
                mode={activeTab}
                team={team}
                galleries={galleries}
                testimonials={testimonials}
                messages={messages}
                isSuperAdmin={isSuperAdmin}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'users' && isSuperAdmin && (
              <AdminUsersTab
                users={users}
                roles={roles}
                passwordResets={passwordResets}
                currentUserId={authUser.id}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'languages' && data && (
              <AdminLanguagesTab
                translations={data.translations}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {activeTab === 'settings' && data && (
              <AdminSettingsTab
                settings={data.settings}
                authToken={authToken}
                onRefresh={handleFullRefresh}
              />
            )}

            {(activeTab === 'logs' || activeTab === 'cpanel') && (
              <AdminBlueprintAndLogsTab mode={activeTab} logs={logs} authToken={authToken} />
            )}
          </section>
        </main>
      </div>

      {/* MOBILE / TABLET ANIMATED SIDEBAR DRAWER */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setMobileMenu(false)} />
          <div
            className={`relative w-72 max-w-[82vw] flex flex-col p-4 space-y-3 z-10 overflow-y-auto animate-tp-slide-right ${
              isSuperAdmin ? 'bg-[#0B1526] text-white' : 'bg-white text-[#123B67]'
            }`}
          >
            <div className={`flex items-center justify-between pb-3 border-b ${isSuperAdmin ? 'border-white/10' : 'border-slate-200'}`}>
              <div>
                <span className="font-bold text-sm block">
                  {isSuperAdmin ? t('admin_shell.exec_command') : t('admin_shell.ops_desk')}
                </span>
                <span className={`text-[11px] ${isSuperAdmin ? 'text-sky-300' : 'text-[#1687C9]'}`}>
                  {authUser.name} · {isSuperAdmin ? t('admin_shell.role_super') : t('admin_shell.role_op_short')}
                </span>
              </div>
              <button type="button" onClick={() => setMobileMenu(false)} aria-label={t('admin_shell.close_menu')} className="p-1.5 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1 flex-1">
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.key);
                      setMobileMenu(false);
                    }}
                    className={`w-full flex items-center gap-2.5 text-left px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                      isSuperAdmin
                        ? active
                          ? 'bg-[#1687C9] text-white font-semibold'
                          : 'text-slate-300 hover:bg-white/10'
                        : active
                          ? 'bg-[#EFF7FC] text-[#1687C9] font-semibold'
                          : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t(item.labelKey)}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={logout}
              className={`w-full py-2.5 text-xs font-semibold rounded-xl cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                isSuperAdmin ? 'bg-white/10 text-white' : 'bg-slate-100 text-[#123B67]'
              }`}
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('admin_shell.logout')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
