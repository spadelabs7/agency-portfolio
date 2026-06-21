import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  LayoutGrid,
  Megaphone,
  Inbox,
  Sparkles,
  Pencil,
  Trash2,
  ArrowLeft,
  Menu,
  X,
  Plus,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

type Tab = "services" | "campaigns" | "inquiries";

const initialServices = [
  { id: 1, name: "SEO & Growth", price: "$4,500/mo", status: "Active" },
  { id: 2, name: "Social Media", price: "$3,800/mo", status: "Active" },
  { id: 3, name: "Branding & Identity", price: "$18,000", status: "Active" },
  { id: 4, name: "Web Design & Dev", price: "$22,000", status: "Draft" },
];

const initialCampaigns = [
  { id: 1, title: "Nova Coffee — Rebrand", client: "Nova Coffee Co.", status: "Live" },
  { id: 2, title: "Hyperion Sportswear Launch", client: "Hyperion", status: "Wrapped" },
  { id: 3, title: "Atlas Finance Web Refresh", client: "Atlas Finance", status: "In Review" },
  { id: 4, title: "Maple Skincare Holiday", client: "Maple Co.", status: "Planning" },
];

const initialInquiries = [
  { id: 1, name: "Sarah Chen", email: "sarah@northwind.co", service: "Branding & Identity", details: "Need a full rebrand for our DTC launch.", date: "2026-06-19" },
  { id: 2, name: "Marcus Patel", email: "m.patel@vexa.io", service: "SEO & Growth", details: "Looking to scale organic traffic 3x in 12 months.", date: "2026-06-20" },
  { id: 3, name: "Lina Torres", email: "lina@studioarc.com", service: "Web Design & Dev", details: "Marketing site redesign + headless CMS.", date: "2026-06-21" },
];

function AdminPage() {
  const [tab, setTab] = useState<Tab>("services");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [services, setServices] = useState(initialServices);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [inquiries, setInquiries] = useState(initialInquiries);

  const nav: { id: Tab; label: string; icon: typeof LayoutGrid; count: number }[] = [
    { id: "services", label: "Manage Services", icon: LayoutGrid, count: services.length },
    { id: "campaigns", label: "Manage Campaigns", icon: Megaphone, count: campaigns.length },
    { id: "inquiries", label: "View Inquiries", icon: Inbox, count: inquiries.length },
  ];

  const onEdit = (label: string, id: number) => toast.info(`Editing ${label} #${id}`);
  const onDelete = (type: Tab, id: number) => {
    if (type === "services") setServices((s) => s.filter((x) => x.id !== id));
    if (type === "campaigns") setCampaigns((s) => s.filter((x) => x.id !== id));
    if (type === "inquiries") setInquiries((s) => s.filter((x) => x.id !== id));
    toast.success("Item deleted");
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-slate-200 bg-white transition-transform md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-rose-500">
                <Sparkles className="h-5 w-5 text-black" />
              </div>
              <div>
                <div className="text-sm font-black">LUMEN&CO</div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Admin Panel</div>
              </div>
            </div>
            <button className="md:hidden" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
          </div>
          <nav className="flex-1 space-y-1 p-4">
            {nav.map((n) => {
              const active = tab === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => { setTab(n.id); setSidebarOpen(false); }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-3"><n.icon className="h-4 w-4" />{n.label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${active ? "bg-white/15" : "bg-slate-200 text-slate-600"}`}>{n.count}</span>
                </button>
              );
            })}
          </nav>
          <div className="border-t border-slate-200 p-4">
            <Link to="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
              <ArrowLeft className="h-4 w-4" /> Back to website
            </Link>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <button className="md:hidden" onClick={() => setSidebarOpen(true)}><Menu className="h-5 w-5" /></button>
            <div>
              <h1 className="text-lg font-bold capitalize">{nav.find((n) => n.id === tab)?.label}</h1>
              <p className="text-xs text-slate-500">Manage your agency's {tab} from one place.</p>
            </div>
          </div>
          <button
            onClick={() => toast.info("Create flow coming soon")}
            className="hidden items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 sm:inline-flex"
          >
            <Plus className="h-4 w-4" /> New
          </button>
        </header>

        <main className="flex-1 p-6">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            {tab === "services" && (
              <DataTable
                headers={["Service", "Price", "Status", ""]}
                rows={services.map((s) => [
                  <span className="font-semibold">{s.name}</span>,
                  s.price,
                  <StatusPill label={s.status} />,
                  <Actions onEdit={() => onEdit("service", s.id)} onDelete={() => onDelete("services", s.id)} />,
                ])}
              />
            )}
            {tab === "campaigns" && (
              <DataTable
                headers={["Campaign", "Client", "Status", ""]}
                rows={campaigns.map((c) => [
                  <span className="font-semibold">{c.title}</span>,
                  c.client,
                  <StatusPill label={c.status} />,
                  <Actions onEdit={() => onEdit("campaign", c.id)} onDelete={() => onDelete("campaigns", c.id)} />,
                ])}
              />
            )}
            {tab === "inquiries" && (
              <DataTable
                headers={["Name", "Email", "Service", "Details", "Date", ""]}
                rows={inquiries.map((i) => [
                  <span className="font-semibold">{i.name}</span>,
                  <span className="text-slate-600">{i.email}</span>,
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">{i.service}</span>,
                  <span className="line-clamp-2 max-w-xs text-slate-600">{i.details}</span>,
                  <span className="text-slate-500">{i.date}</span>,
                  <Actions onEdit={() => onEdit("inquiry", i.id)} onDelete={() => onDelete("inquiries", i.id)} />,
                ])}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={headers.length} className="px-6 py-12 text-center text-slate-400">No records yet.</td></tr>
          ) : rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-100 transition hover:bg-slate-50">
              {r.map((cell, j) => <td key={j} className="px-6 py-4 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusPill({ label }: { label: string }) {
  const color =
    label === "Active" || label === "Live" ? "bg-emerald-100 text-emerald-800"
    : label === "Draft" || label === "Planning" ? "bg-slate-200 text-slate-700"
    : label === "In Review" ? "bg-amber-100 text-amber-800"
    : "bg-blue-100 text-blue-800";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{label}</span>;
}

function Actions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex justify-end gap-1">
      <button onClick={onEdit} className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
        <Pencil className="h-3.5 w-3.5" /> Edit
      </button>
      <button onClick={onDelete} className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50">
        <Trash2 className="h-3.5 w-3.5" /> Delete
      </button>
    </div>
  );
}
