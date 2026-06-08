import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Search, ShieldCheck, ShieldX } from 'lucide-react';
import dayjs from 'dayjs';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import Button from '../../components/ui/Button';
import { certificateApi } from '../../api/certificateApi';

export default function CertVerify() {
  const dispatch = useDispatch();
  const [certNo, setCertNo] = useState('');
  const [state, setState] = useState({ data: null, error: null, loading: false, attempted: false });
  const cert = state.data?.data;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!certNo.trim()) return;
    setState({ data: null, error: null, loading: true, attempted: true });
    try {
      const data = await dispatch(certificateApi.endpoints.verifyCertificate.initiate(certNo.trim(), { forceRefetch: true })).unwrap();
      setState({ data, error: null, loading: false, attempted: true });
    } catch (error) {
      setState({ data: null, error, loading: false, attempted: true });
    }
  };

  return (
    <>
      <SEO title="Verify certificate" path="/certificate/verify" />
      <PageHero title="Verify a certificate" subtitle="Confirm the authenticity of a DCC Infotech certificate." crumbs={[{ label: 'Verify certificate' }]}
        image="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=2000&q=80" />
      <section className="section-pad bg-white">
        <div className="container-main max-w-xl">
          <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center bg-white border border-gray-300 rounded-md flex-1 overflow-hidden focus-within:border-primary-600">
              <Search size={18} className="ml-3 text-gray-400" />
              <input value={certNo} onChange={(e) => setCertNo(e.target.value)} placeholder="Certificate number" aria-label="Certificate number" className="px-3 py-3 flex-1 outline-none" />
            </div>
            <Button type="submit" disabled={state.loading}>{state.loading ? 'Checking…' : 'Verify'}</Button>
          </form>

          {state.attempted && !state.loading && (
            <div className="mt-8">
              {cert && cert.isValid !== false ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center gap-2 text-success font-semibold mb-3"><ShieldCheck size={22} /> Authentic certificate</div>
                  <dl className="grid grid-cols-2 gap-y-2 text-sm">
                    <dt className="text-gray-500">Certificate No</dt><dd className="font-mono font-semibold text-oxford">{cert.certNo}</dd>
                    <dt className="text-gray-500">Student</dt><dd className="font-semibold">{cert.studentName}</dd>
                    <dt className="text-gray-500">Course</dt><dd>{cert.courseName}</dd>
                    {cert.grade && <><dt className="text-gray-500">Grade</dt><dd>{cert.grade}</dd></>}
                    {cert.issueDate && <><dt className="text-gray-500">Issued</dt><dd>{dayjs(cert.issueDate).format('DD MMM YYYY')}</dd></>}
                  </dl>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-2 text-danger font-semibold">
                  <ShieldX size={22} /> {state.error?.data?.message || 'This certificate could not be verified.'}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
