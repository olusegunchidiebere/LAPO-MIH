import { Download, FileText } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { reports } from '../data/mockData.js';

export default function Reports() {
  return (
    <>
      <PageHeader
        eyebrow="Management reporting"
        title="Reports"
        description="Generate operational briefs for branch managers, regional admins, and executive stakeholders using current field intelligence data."
        actions={<button className="inline-flex items-center gap-2 rounded-lg bg-lapo-green px-4 py-2.5 text-sm font-bold text-white"><FileText size={16} /> Create Report</button>}
      />

      <DataTable
        rows={reports}
        columns={[
          { key: 'title', label: 'Report' },
          { key: 'owner', label: 'Owner' },
          { key: 'updated', label: 'Last Updated' },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge>{row.status}</StatusBadge> },
          {
            key: 'action',
            label: 'Action',
            render: () => (
              <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700">
                <Download size={14} /> Export
              </button>
            ),
          },
        ]}
      />
    </>
  );
}
