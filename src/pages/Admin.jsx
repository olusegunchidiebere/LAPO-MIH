import { ShieldCheck, UserPlus } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { users } from '../data/mockData.js';

export default function Admin() {
  return (
    <>
      <PageHeader
        eyebrow="Platform administration"
        title="Admin"
        description="Manage users, role access, branch assignments, validation workflows, and regional intelligence permissions."
        actions={<button className="inline-flex items-center gap-2 rounded-lg bg-lapo-green px-4 py-2.5 text-sm font-bold text-white"><UserPlus size={16} /> Add User</button>}
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {['Role templates', 'Approval queues', 'Branch permissions'].map((item, index) => (
          <div key={item} className="panel p-5">
            <ShieldCheck className="mb-4 text-lapo-green" size={24} />
            <p className="text-sm text-slate-500">{item}</p>
            <p className="mt-2 text-2xl font-bold text-ink">{[3, 14, 27][index]}</p>
          </div>
        ))}
      </div>

      <DataTable
        rows={users}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'role', label: 'Role' },
          { key: 'branch', label: 'Branch / Region' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge>{row.status}</StatusBadge> },
        ]}
      />
    </>
  );
}
