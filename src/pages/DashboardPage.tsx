import { AppLayout } from '@/components/AppLayout';
import { StatCard } from '@/components/StatCard';
import { BrutalCard } from '@/components/BrutalCard';
import { ActivityFeed } from '@/components/ActivityFeed';
import { mockDocuments, mockApprovals, mockActivities } from '@/data/mockData';
import { FileText, AlertTriangle, XCircle, Clock } from 'lucide-react';

const DashboardPage = () => {
  const totalDocs = mockDocuments.length;
  const expiring = mockDocuments.filter(d => d.status === 'expiring').length;
  const expired = mockDocuments.filter(d => d.status === 'expired').length;
  const pendingApprovals = mockApprovals.filter(a => a.status !== 'approved').length;

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-mono font-bold uppercase">Dashboard</h1>
          <p className="text-muted-foreground font-medium mt-1">
            Overview of compliance across all institutes
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Documents" value={totalDocs} icon={<FileText />} />
          <StatCard label="Expiring Soon" value={expiring} icon={<AlertTriangle />} variant="warning" />
          <StatCard label="Expired" value={expired} icon={<XCircle />} variant="danger" />
          <StatCard label="Pending Approvals" value={pendingApprovals} icon={<Clock />} variant="success" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Document Status Overview */}
          <BrutalCard flat>
            <h2 className="text-xl font-mono font-bold uppercase mb-4">Document Status</h2>
            <div className="space-y-3">
              {mockDocuments.slice(0, 6).map(doc => (
                <div key={doc.id} className="flex items-center justify-between border-b-2 border-muted pb-2">
                  <div>
                    <p className="font-bold text-sm">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.instituteName}</p>
                  </div>
                  <span className={
                    doc.status === 'valid' ? 'status-valid' :
                    doc.status === 'expiring' ? 'status-expiring' :
                    'status-expired'
                  }>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </BrutalCard>

          {/* Activity Feed */}
          <BrutalCard flat>
            <h2 className="text-xl font-mono font-bold uppercase mb-4">Activity & Reminders</h2>
            <ActivityFeed activities={mockActivities} limit={8} />
          </BrutalCard>
        </div>
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
