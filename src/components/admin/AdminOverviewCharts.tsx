import { useMemo } from 'react';
import { Filter, RotateCcw, TrendingUp, Wallet } from 'lucide-react';
import type { AgentProfile, DashboardStats, Service, User } from '../../types';
import { formatIdr } from '../../utils/validation';
import { ChartJsCanvas } from '../common/ChartJsCanvas';
import { useApp } from '../../context/AppContext';
import { getLocalizedService } from '../../utils/localize';

export interface DashboardFilterState {
  dateFrom: string;
  dateTo: string;
  month: string;
  year: string;
  adminId: string;
  agentId: string;
  serviceId: string;
}

interface Props {
  stats: DashboardStats;
  filters: DashboardFilterState;
  onChangeFilters: (next: DashboardFilterState) => void;
  services: Service[];
  agents: AgentProfile[];
  staffUsers: User[];
  isSuperAdmin: boolean;
}

export const EMPTY_DASHBOARD_FILTERS: DashboardFilterState = {
  dateFrom: '',
  dateTo: '',
  month: '',
  year: '',
  adminId: '',
  agentId: '',
  serviceId: '',
};

export function AdminOverviewCharts({
  stats,
  filters,
  onChangeFilters,
  services,
  agents,
  staffUsers,
  isSuperAdmin,
}: Props) {
  const { t, locale, data } = useApp();
  const fin = stats.financial;

  const hasActiveFilters = Boolean(
    filters.dateFrom ||
      filters.dateTo ||
      filters.month ||
      filters.year ||
      filters.adminId ||
      filters.agentId ||
      filters.serviceId
  );

  const monthlyBookingLabels = useMemo(
    () => stats.monthly_bookings.map((m) => m.month),
    [stats.monthly_bookings]
  );
  const monthlyBookingCounts = useMemo(
    () => stats.monthly_bookings.map((m) => m.count),
    [stats.monthly_bookings]
  );
  const monthlyRevenueData = useMemo(
    () => stats.monthly_bookings.map((m) => m.revenue),
    [stats.monthly_bookings]
  );

  const paymentLabels = useMemo(
    () => stats.monthly_payments.map((m) => m.month),
    [stats.monthly_payments]
  );
  const dpSeries = useMemo(
    () => stats.monthly_payments.map((m) => m.dp),
    [stats.monthly_payments]
  );
  const settlementSeries = useMemo(
    () => stats.monthly_payments.map((m) => m.settlement),
    [stats.monthly_payments]
  );

  const agentLabels = useMemo(
    () => stats.agent_performance.map((a) => a.agent_name),
    [stats.agent_performance]
  );
  const agentRevSeries = useMemo(
    () => stats.agent_performance.map((a) => a.revenue),
    [stats.agent_performance]
  );
  const agentComSeries = useMemo(
    () => stats.agent_performance.map((a) => a.commission),
    [stats.agent_performance]
  );

  const tripLabels = useMemo(
    () => stats.popular_services.map((s) => s.name),
    [stats.popular_services]
  );
  const tripCounts = useMemo(
    () => stats.popular_services.map((s) => s.count),
    [stats.popular_services]
  );

  const yearOptions = ['2025', '2026', '2027'];

  return (
    <div className="space-y-6">
      {/* Multi-Criteria Filter Bar */}
      <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#123B67]">
            <Filter className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
            <span>{t('admin_charts.filter_title')}</span>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => onChangeFilters(EMPTY_DASHBOARD_FILTERS)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#1687C9] hover:text-[#123B67] bg-sky-50 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>{t('admin_charts.reset')}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 text-xs">
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.date_from')}</label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => onChangeFilters({ ...filters, dateFrom: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.date_to')}</label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => onChangeFilters({ ...filters, dateTo: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.month')}</label>
            <input
              type="month"
              value={filters.month}
              onChange={(e) => onChangeFilters({ ...filters, month: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.year')}</label>
            <select
              value={filters.year}
              onChange={(e) => onChangeFilters({ ...filters, year: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            >
              <option value="">{t('admin_charts.all_years')}</option>
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.trip_type')}</label>
            <select
              value={filters.serviceId}
              onChange={(e) => onChangeFilters({ ...filters, serviceId: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            >
              <option value="">{t('admin_charts.all_trips')}</option>
              {services.map((s) => (
                <option key={s.id} value={String(s.id)}>
                  {getLocalizedService(s, locale, data?.categories || []).name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.agent')}</label>
            <select
              value={filters.agentId}
              onChange={(e) => onChangeFilters({ ...filters, agentId: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            >
              <option value="">{t('admin_charts.all_agents')}</option>
              {agents.map((a) => (
                <option key={a.id} value={String(a.id)}>
                  {a.agency_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t('admin_charts.admin')}</label>
            <select
              value={filters.adminId}
              onChange={(e) => onChangeFilters({ ...filters, adminId: e.target.value })}
              className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-[#123B67]"
            >
              <option value="">{t('admin_charts.all_admins')}</option>
              {staffUsers.map((u) => (
                <option key={u.id} value={String(u.id)}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Financial Executive P&L Strip */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#123B67]">
              {isSuperAdmin ? t('admin_charts.pnl_super') : t('admin_charts.pnl_op')}
            </h3>
          </div>
          <span className="text-[11px] text-slate-500">
            {t('admin_charts.dp_in')} <strong className="font-mono text-[#123B67]">{formatIdr(fin.dp_cash_in)}</strong> ·{' '}
            {t('admin_charts.settlement_in')} <strong className="font-mono text-[#123B67]">{formatIdr(fin.settlement_cash_in)}</strong>
          </span>
        </div>

        <div className={`grid grid-cols-2 ${isSuperAdmin ? 'lg:grid-cols-6' : 'lg:grid-cols-3'} gap-3`}>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] text-slate-500">{t('admin_charts.gross_booking')}</p>
            <p className="font-mono text-base sm:text-lg font-extrabold text-[#123B67] mt-1 tabular-nums">
              {formatIdr(fin.gross_booking_value)}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <p className="text-[11px] text-emerald-700">{t('admin_charts.verified_cash')}</p>
            <p className="font-mono text-base sm:text-lg font-extrabold text-emerald-800 mt-1 tabular-nums">
              {formatIdr(fin.verified_cash_in)}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-[11px] text-amber-800">{t('admin_charts.receivables')}</p>
            <p className="font-mono text-base sm:text-lg font-extrabold text-amber-900 mt-1 tabular-nums">
              {formatIdr(fin.outstanding_receivables)}
            </p>
          </div>

          {isSuperAdmin && (
            <>
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
                <p className="text-[11px] text-[#123B67]">{t('admin_charts.total_comm')}</p>
                <p className="font-mono text-base sm:text-lg font-extrabold text-[#1687C9] mt-1 tabular-nums">
                  {formatIdr(fin.total_commissions)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <p className="text-[11px] text-rose-700">{t('admin_charts.expenses_refund')}</p>
                <p className="font-mono text-base sm:text-lg font-extrabold text-rose-800 mt-1 tabular-nums">
                  {formatIdr(fin.approved_expenses + fin.completed_refunds)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B1526] text-white border border-slate-800">
                <p className="text-[11px] text-sky-200 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  <span>{t('admin_charts.net_profit')}</span>
                </p>
                <p className="font-mono text-base sm:text-lg font-extrabold text-emerald-300 mt-1 tabular-nums">
                  {formatIdr(fin.net_operating_profit)}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 5 Interactive Chart.js Analytics Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#123B67]">{t('admin_charts.chart_bookings_title')}</h3>
            <span className="text-[11px] font-mono text-slate-400">{t('admin_charts.chart_bookings_sub')}</span>
          </div>
          <ChartJsCanvas
            type="bar"
            testId="chart-monthly-bookings"
            labels={monthlyBookingLabels}
            datasets={[
              {
                label: t('admin_charts.chart_bookings_ds'),
                data: monthlyBookingCounts,
                backgroundColor: '#1687C9',
                borderRadius: 6,
              },
            ]}
          />
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#123B67]">{t('admin_charts.chart_rev_title')}</h3>
            <span className="text-[11px] font-mono text-slate-400">{t('admin_charts.chart_rev_sub')}</span>
          </div>
          <ChartJsCanvas
            type="line"
            testId="chart-monthly-revenue"
            currencyPrefix
            labels={monthlyBookingLabels}
            datasets={[
              {
                label: t('admin_charts.chart_rev_ds'),
                data: monthlyRevenueData,
                borderColor: '#123B67',
                backgroundColor: 'rgba(22, 135, 201, 0.14)',
                tension: 0.35,
                fill: true,
              },
            ]}
          />
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#123B67]">{t('admin_charts.chart_pay_title')}</h3>
            <span className="text-[11px] font-mono text-slate-400">{t('admin_charts.chart_pay_sub')}</span>
          </div>
          <ChartJsCanvas
            type="bar"
            testId="chart-dp-vs-settlement"
            currencyPrefix
            labels={paymentLabels}
            datasets={[
              {
                label: t('admin_charts.chart_pay_dp'),
                data: dpSeries,
                backgroundColor: '#1687C9',
                borderRadius: 6,
              },
              {
                label: t('admin_charts.chart_pay_settle'),
                data: settlementSeries,
                backgroundColor: '#123B67',
                borderRadius: 6,
              },
            ]}
          />
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#123B67]">{t('admin_charts.chart_agent_title')}</h3>
            <span className="text-[11px] font-mono text-slate-400">{t('admin_charts.chart_agent_sub')}</span>
          </div>
          <ChartJsCanvas
            type="bar"
            testId="chart-agent-performance"
            currencyPrefix
            labels={agentLabels.length > 0 ? agentLabels : [t('admin_charts.chart_agent_none')]}
            datasets={[
              {
                label: t('admin_charts.chart_agent_rev'),
                data: agentRevSeries.length > 0 ? agentRevSeries : [0],
                backgroundColor: '#0B1526',
                borderRadius: 6,
              },
              {
                label: t('admin_charts.chart_agent_comm'),
                data: agentComSeries.length > 0 ? agentComSeries : [0],
                backgroundColor: '#38BDF8',
                borderRadius: 6,
              },
            ]}
          />
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#123B67]">{t('admin_charts.chart_trip_title')}</h3>
            <span className="text-[11px] font-mono text-slate-400">{t('admin_charts.chart_trip_sub')}</span>
          </div>
          <div className="max-w-xl mx-auto">
            <ChartJsCanvas
              type="doughnut"
              testId="chart-trip-sales"
              heightClass="h-64"
              labels={tripLabels}
              datasets={[
                {
                  label: t('admin_charts.chart_trip_ds'),
                  data: tripCounts,
                  backgroundColor: ['#123B67', '#1687C9', '#0EA5E9', '#38BDF8', '#0284C7', '#64748B'],
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
