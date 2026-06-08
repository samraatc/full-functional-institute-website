import { useState } from 'react';
import { Search, CheckCircle2, XCircle } from 'lucide-react';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import Button from '../../components/ui/Button';
import { useLazyVerifyAdmission } from './useLazyVerify';

export default function VerifyAdmission() {
  const [regNo, setRegNo] = useState('');
  const { trigger, data, error, isFetching, attempted } = useLazyVerifyAdmission();
  const record = data?.data;

  const onSubmit = (e) => { e.preventDefault(); if (regNo.trim()) trigger(regNo.trim()); };

  return (
    <>
      <SEO title="Verify admission" path="/admission/verify" />
      <PageHero title="Verify an admission" subtitle="Enter a registration number to check its status." crumbs={[{ label: 'Admission', href: '/admission' }, { label: 'Verify' }]} />
      <section className="section-pad bg-white">
        <div className="container-main max-w-xl">
          <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center bg-white border border-gray-300 rounded-md flex-1 overflow-hidden focus-within:border-primary-600">
              <Search size={18} className="ml-3 text-gray-400" />
              <input value={regNo} onChange={(e) => setRegNo(e.target.value)} placeholder="e.g. DCC-2026-001" aria-label="Registration number" className="px-3 py-3 flex-1 outline-none" />
            </div>
            <Button type="submit" disabled={isFetching}>{isFetching ? 'Checking…' : 'Verify'}</Button>
          </form>

          {attempted && !isFetching && (
            <div className="mt-8">
              {record ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center gap-2 text-success font-semibold mb-3"><CheckCircle2 size={22} /> Valid admission record</div>
                  <dl className="grid grid-cols-2 gap-y-2 text-sm">
                    <dt className="text-gray-500">Reg No</dt><dd className="font-mono font-semibold text-oxford">{record.regNo}</dd>
                    <dt className="text-gray-500">Student</dt><dd className="font-semibold">{record.studentName}</dd>
                    <dt className="text-gray-500">Course</dt><dd>{record.courseId?.title || record.courseName || '—'}</dd>
                    <dt className="text-gray-500">Status</dt><dd className="capitalize">{record.status}</dd>
                  </dl>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-2 text-danger font-semibold">
                  <XCircle size={22} /> {error?.data?.message || 'No record found for this registration number.'}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
