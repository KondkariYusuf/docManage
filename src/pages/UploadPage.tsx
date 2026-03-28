import { useState } from 'react';
import { AppLayout } from '@/components/AppLayout';
import { mockInstitutes } from '@/data/mockData';
import { CATEGORIES } from '@/data/types';
import { Upload, CheckCircle } from 'lucide-react';

const UploadPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-mono font-bold uppercase">Upload Document</h1>
          <p className="text-muted-foreground font-medium mt-1">
            Upload compliance documents for review and approval
          </p>
        </div>

        {submitted ? (
          <div
            className="bg-[hsl(142,70%,92%)] border-[3px] border-foreground p-8 text-center"
            style={{ boxShadow: '6px 6px 0px hsl(150 10% 10%)' }}
          >
            <CheckCircle className="mx-auto text-status-valid mb-4" size={48} />
            <h2 className="text-2xl font-mono font-bold uppercase mb-2">Document Uploaded!</h2>
            <p className="text-muted-foreground font-medium">
              Your document has been submitted for Staff/HOD review.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-card border-[3px] border-foreground p-8 space-y-6"
            style={{ boxShadow: '6px 6px 0px hsl(150 10% 10%)' }}
          >
            <div>
              <label className="text-sm font-bold uppercase tracking-wider block mb-2">Document Name</label>
              <input type="text" required className="brutal-input" placeholder="e.g. NAAC Accreditation Certificate" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold uppercase tracking-wider block mb-2">Category</label>
                <select required className="brutal-input">
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-bold uppercase tracking-wider block mb-2">Institute</label>
                <select required className="brutal-input">
                  <option value="">Select institute</option>
                  {mockInstitutes.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold uppercase tracking-wider block mb-2">Responsible User</label>
                <input type="text" required className="brutal-input" placeholder="e.g. Dr. Naeem Ansari" />
              </div>
              <div>
                <label className="text-sm font-bold uppercase tracking-wider block mb-2">Expiry Date</label>
                <input type="date" required className="brutal-input" />
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className="text-sm font-bold uppercase tracking-wider block mb-2">Upload File</label>
              <div className="border-[3px] border-dashed border-foreground p-8 text-center bg-muted">
                <Upload className="mx-auto text-muted-foreground mb-3" size={40} />
                <p className="font-bold text-sm">Drag and drop or click to upload</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, DOC, XLS, ZIP — Max 25MB</p>
                <input type="file" className="hidden" />
                <button type="button" className="brutal-button mt-4 !py-2 !px-4 !text-xs">
                  Browse Files
                </button>
              </div>
            </div>

            <button type="submit" className="brutal-button w-full text-lg">
              Submit for Review →
            </button>
          </form>
        )}
      </div>
    </AppLayout>
  );
};

export default UploadPage;
