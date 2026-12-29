import React, { useMemo, useState } from 'react';
import {
  Banknote,
  Bus,
  Download,
  FileText,
  GraduationCap,
  Home,
  Receipt,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  FEE_COLUMNS,
  FEE_STRUCTURE_2027,
  type FeeLineItem,
} from '@/src/config/feeStructure';
import { FeeStructureModal } from '@/src/components/ui/FeeStructureModal';

type FeeTabKey = 'day' | 'boarding' | 'other' | 'transport';

const renderFeeTable = (
  rows: FeeLineItem[],
  totals: Record<(typeof FEE_COLUMNS)[number]['key'], string>
) => (
  <div className="overflow-x-auto rounded-xl border border-[#CFD3D8]">
    <table className="w-full min-w-[680px] text-left border-collapse text-sm">
      <thead>
        <tr className="bg-[#23272E] text-white">
          <th className="py-3.5 px-4 font-display font-bold text-xs uppercase tracking-wider">
            Fee Items (KSh / Term)
          </th>
          {FEE_COLUMNS.map((col) => (
            <th
              key={col.key}
              className="py-3.5 px-3 text-right font-display font-bold text-xs uppercase tracking-wider"
            >
              <span className="block">{col.label}</span>
              {col.sublabel && (
                <span className="block text-[11px] font-medium text-white/75 normal-case tracking-normal mt-0.5">
                  {col.sublabel}
                </span>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-[#CFD3D8] bg-white">
        {rows.map((row) => (
          <tr key={row.item} className="hover:bg-[#ECEEF0] transition-colors">
            <td className="py-3.5 px-4 font-semibold text-[#23272E]">
              {row.item}
            </td>
            {FEE_COLUMNS.map((col) => {
              const val = row.values[col.key];
              const isMuted = val === 'N/A' || val === 'Boarding only';
              return (
                <td
                  key={col.key}
                  className={[
                    'py-3.5 px-3 text-right tabular-nums',
                    isMuted
                      ? 'text-xs italic text-[#636973]'
                      : 'font-medium text-[#1E2228]',
                  ].join(' ')}
                >
                  {val}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="bg-[#E5E8EC] border-t-2 border-[#8C253D]/40">
          <td className="py-3.5 px-4 font-display font-bold text-[#23272E]">
            Total Termly Fees (KSh)
          </td>
          {FEE_COLUMNS.map((col) => {
            const total = totals[col.key];
            const isMuted = total === 'Boarding only';
            return (
              <td
                key={col.key}
                className={[
                  'py-3.5 px-3 text-right tabular-nums font-display font-extrabold',
                  isMuted ? 'text-xs italic text-[#636973] font-semibold' : 'text-[#6B1D2F]',
                ].join(' ')}
              >
                {total}
              </td>
            );
          })}
        </tr>
      </tfoot>
    </table>
  </div>
);

export const FeeStructureTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FeeTabKey>('day');
  const [routeQuery, setRouteQuery] = useState('');
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [downloadHref, setDownloadHref] = useState<string>(
    FEE_STRUCTURE_2027.pdfStaticPath
  );

  React.useEffect(() => {
    let active = true;
    fetch(FEE_STRUCTURE_2027.pdfPath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (
          active &&
          res.ok &&
          contentType.toLowerCase().includes('application/pdf')
        ) {
          setDownloadHref(`${FEE_STRUCTURE_2027.pdfPath}?download=1`);
        }
      })
      .catch(() => {
        // Keep static asset path as guaranteed binary PDF download
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredTransportTiers = useMemo(() => {
    const q = routeQuery.trim().toLowerCase();
    if (!q) return FEE_STRUCTURE_2027.transport.tiers;
    return FEE_STRUCTURE_2027.transport.tiers.filter(
      (tier) =>
        tier.areas.toLowerCase().includes(q) ||
        tier.amountKsh.toLowerCase().includes(q)
    );
  }, [routeQuery]);

  return (
    <>
    <div id="fee-structure" className="mt-16 rounded-2xl bg-white border border-[#CFD3D8] p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_-16px_rgba(35,39,46,0.12)]">
      {/* Header + Official PDF Download */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#CFD3D8]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F5E46]">
            {FEE_STRUCTURE_2027.academicYear} · {FEE_STRUCTURE_2027.postalAddress}
          </p>
          <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#23272E]">
            Official 2027 Fee Structure
          </h3>
          <p className="mt-1.5 text-sm text-[#464C55]">
            Transparent per-term fees in Kenyan Shillings (KSh) across Day Scholars,
            Boarders, Other Charges, and School Transport routes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setPdfModalOpen(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-[#6B1D2F]/25 text-sm font-semibold text-[#6B1D2F] hover:bg-[#E4E7EB] transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>View Full PDF</span>
          </button>
          <a
            href={downloadHref}
            download="Royal_Metropolis_Fee_Structure_2027.pdf"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full rm-gradient text-sm font-semibold text-white shadow-sm hover:brightness-105 transition-all"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Fee Structure (PDF)</span>
          </a>
        </div>
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Fee structure categories"
        className="mt-6 flex flex-wrap gap-2.5"
      >
        {(
          [
            { key: 'day', label: 'Day Scholars', icon: GraduationCap },
            { key: 'boarding', label: 'Boarders', icon: Home },
            { key: 'other', label: 'Other Charges', icon: Receipt },
            { key: 'transport', label: 'Transport Routes', icon: Bus },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={[
                'inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-sm font-semibold transition-all cursor-pointer',
                active
                  ? 'rm-gradient text-white shadow-sm'
                  : 'bg-[#ECEEF0] border border-[#CFD3D8] text-[#3A3F47] hover:text-[#23272E]',
              ].join(' ')}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'day' && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#464C55]">
              {FEE_STRUCTURE_2027.dayScholars.intro}
            </p>
            {renderFeeTable(
              FEE_STRUCTURE_2027.dayScholars.rows,
              FEE_STRUCTURE_2027.dayScholars.totals
            )}
            <p className="text-xs italic text-[#525861]">
              {FEE_STRUCTURE_2027.dayScholars.transportNote}
            </p>
          </div>
        )}

        {activeTab === 'boarding' && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#464C55]">
              {FEE_STRUCTURE_2027.boarders.intro}
            </p>
            {renderFeeTable(
              FEE_STRUCTURE_2027.boarders.rows,
              FEE_STRUCTURE_2027.boarders.totals
            )}
          </div>
        )}

        {activeTab === 'other' && (
          <div className="space-y-4">
            <p className="text-sm text-[#464C55]">
              Payable in Term One unless stated otherwise.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#CFD3D8]">
              <table className="w-full min-w-[560px] text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#23272E] text-white">
                    <th className="py-3.5 px-4 font-display font-bold text-xs uppercase tracking-wider">
                      Item
                    </th>
                    <th className="py-3.5 px-4 font-display font-bold text-xs uppercase tracking-wider">
                      Applies To
                    </th>
                    <th className="py-3.5 px-4 font-display font-bold text-xs uppercase tracking-wider text-right">
                      Amount / Quantity
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CFD3D8] bg-white">
                  {FEE_STRUCTURE_2027.otherCharges.map((charge) => (
                    <tr
                      key={charge.item}
                      className="hover:bg-[#ECEEF0] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#23272E]">
                        {charge.item}
                      </td>
                      <td className="py-3.5 px-4 text-[#464C55]">
                        {charge.appliesTo}
                      </td>
                      <td className="py-3.5 px-4 text-right font-semibold text-[#6B1D2F] tabular-nums">
                        {charge.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'transport' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-[#464C55] max-w-2xl">
                {FEE_STRUCTURE_2027.transport.intro}
              </p>
              <div className="relative sm:w-64 shrink-0">
                <Search
                  className="w-4 h-4 text-[#636973] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={routeQuery}
                  onChange={(e) => setRouteQuery(e.target.value)}
                  placeholder="Find your area (e.g. Konate)"
                  aria-label="Search transport pick-up area"
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-full border border-[#CFD3D8] bg-[#ECEEF0] text-sm text-[#23272E] placeholder:text-[#636973] focus:border-[#8C253D] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#CFD3D8]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#23272E] text-white">
                    <th className="py-3.5 px-4 font-display font-bold text-xs uppercase tracking-wider w-40">
                      Amount (KSh / Term)
                    </th>
                    <th className="py-3.5 px-4 font-display font-bold text-xs uppercase tracking-wider">
                      Pick-Up / Drop-Off Areas & Surrounding Areas
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CFD3D8] bg-white">
                  {filteredTransportTiers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={2}
                        className="py-6 px-4 text-center text-sm text-[#636973]"
                      >
                        No matching stop found for "{routeQuery}". Call our
                        Directors (0700 470 081 / 0727 548 301) to confirm
                        nearest pick-up point.
                      </td>
                    </tr>
                  ) : (
                    filteredTransportTiers.map((tier) => (
                      <tr
                        key={tier.amountKsh}
                        className="hover:bg-[#ECEEF0] transition-colors"
                      >
                        <td className="py-3.5 px-4 font-display font-bold text-[#6B1D2F] tabular-nums whitespace-nowrap align-top">
                          KSh {tier.amountKsh}
                        </td>
                        <td className="py-3.5 px-4 text-[#1E2228] leading-relaxed">
                          {tier.areas}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Payment Guidelines & Official Bank / Lipa na M-Pesa Accounts */}
      <div className="mt-10 pt-8 border-t border-[#CFD3D8] space-y-6">
        <div className="rounded-xl bg-[#ECEEF0] border border-[#CFD3D8] p-5">
          <h4 className="font-display text-base font-bold text-[#23272E] flex items-center gap-2">
            <ShieldAlert
              className="w-4 h-4 text-[#8C253D] shrink-0"
              aria-hidden="true"
            />
            <span>Fee Payment Guidelines</span>
          </h4>
          <ol className="mt-3 space-y-2 text-sm text-[#3A3F47] list-decimal list-inside">
            {FEE_STRUCTURE_2027.paymentGuidelines.map((rule) => (
              <li key={rule} className="leading-relaxed">
                {rule}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs font-semibold text-[#6B1D2F]">
            {FEE_STRUCTURE_2027.uniformNote}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Lipa na M-Pesa */}
          <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-[#CFD3D8]">
            <div className="bg-[#E5E8EC] px-4 py-3 border-b border-[#CFD3D8] flex items-center gap-2">
              <Banknote className="w-4 h-4 text-[#1F5E46]" aria-hidden="true" />
              <h4 className="font-display text-sm font-bold text-[#23272E]">
                Lipa na M-Pesa Channels
              </h4>
            </div>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#ECEEF0] text-[#525861] border-b border-[#CFD3D8]">
                  <th className="py-2.5 px-4 font-semibold">Bank / Purpose</th>
                  <th className="py-2.5 px-3 font-semibold">Paybill No.</th>
                  <th className="py-2.5 px-4 font-semibold">Account No.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CFD3D8] bg-white">
                {FEE_STRUCTURE_2027.mpesaAccounts.map((acc) => (
                  <tr key={`${acc.channel}-${acc.account}`}>
                    <td className="py-2.5 px-4 font-semibold text-[#23272E]">
                      {acc.channel}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-[#6B1D2F] tabular-nums">
                      {acc.paybill}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[#1E2228]">
                      {acc.account}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Direct Bank Deposit */}
          <div className="lg:col-span-5 overflow-x-auto rounded-xl border border-[#CFD3D8]">
            <div className="bg-[#E5E8EC] px-4 py-3 border-b border-[#CFD3D8]">
              <h4 className="font-display text-sm font-bold text-[#23272E]">
                Direct Bank Deposit (Not Bank Transfer)
              </h4>
            </div>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#ECEEF0] text-[#525861] border-b border-[#CFD3D8]">
                  <th className="py-2.5 px-4 font-semibold">Bank</th>
                  <th className="py-2.5 px-4 font-semibold">Account No.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CFD3D8] bg-white">
                {FEE_STRUCTURE_2027.bankAccounts.map((bank) => (
                  <tr key={bank.bank}>
                    <td className="py-2.5 px-4 font-semibold text-[#23272E]">
                      {bank.bank}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-bold text-[#6B1D2F] tabular-nums">
                      {bank.accountNo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <FeeStructureModal
      isOpen={pdfModalOpen}
      onClose={() => setPdfModalOpen(false)}
      pdfViewUrl={FEE_STRUCTURE_2027.pdfStaticPath}
      downloadHref={downloadHref}
    />
    </>
  );
};
