import { useState } from 'react';
import { AppLayout } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { mockDocuments } from '@/data/mockData';
import { CATEGORIES } from '@/data/types';
import { Search } from 'lucide-react';

const DocumentsPage = () => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = mockDocuments.filter(doc => {
    const matchSearch = doc.name.toLowerCase().includes(search.toLowerCase()) ||
                        doc.instituteName.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    const matchStatus = statusFilter === 'all' || doc.status === statusFilter;
    return matchSearch && matchCategory && matchStatus;
  });

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-mono font-bold uppercase">Documents</h1>
          <p className="text-muted-foreground font-medium mt-1">
            All compliance documents across institutes
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="brutal-input pl-10"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="brutal-input"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="brutal-input"
          >
            <option value="all">All Status</option>
            <option value="valid">Valid</option>
            <option value="expiring">Expiring</option>
            <option value="expired">Expired</option>
          </select>
        </div>

        {/* Table */}
        <div className="border-[3px] border-foreground overflow-x-auto" style={{ boxShadow: '4px 4px 0px hsl(150 10% 10%)' }}>
          <table className="w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider border-r-2 border-foreground/30">Document</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider border-r-2 border-foreground/30 hidden md:table-cell">Institute</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider border-r-2 border-foreground/30 hidden lg:table-cell">Category</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider border-r-2 border-foreground/30">Expiry</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider border-r-2 border-foreground/30">Status</th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider">Approval</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc, idx) => (
                <tr key={doc.id} className={`${idx % 2 === 0 ? 'bg-card' : 'bg-muted/50'} border-t-2 border-foreground/20`}>
                  <td className="px-4 py-3 border-r-2 border-foreground/10">
                    <p className="font-bold text-sm">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.fileType} · {doc.fileSize}</p>
                  </td>
                  <td className="px-4 py-3 text-sm hidden md:table-cell border-r-2 border-foreground/10">{doc.instituteName}</td>
                  <td className="px-4 py-3 text-sm hidden lg:table-cell border-r-2 border-foreground/10">{doc.category}</td>
                  <td className="px-4 py-3 text-sm font-mono border-r-2 border-foreground/10">{doc.expiryDate}</td>
                  <td className="px-4 py-3 border-r-2 border-foreground/10"><StatusBadge status={doc.status} /></td>
                  <td className="px-4 py-3"><StatusBadge status={doc.approvalStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground font-bold">No documents found.</div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default DocumentsPage;
