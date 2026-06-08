import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { MapPin, Clock, Briefcase } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useGetCareersQuery, useApplyCareerMutation } from '../api/miscApi';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(10, 'Enter a valid phone'),
  message: z.string().optional(),
});

export default function Career() {
  const { data, isLoading } = useGetCareersQuery();
  const jobs = data?.data || [];
  const [applyCareer, { isLoading: applying }] = useApplyCareerMutation();
  const [selected, setSelected] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    try {
      await applyCareer({ id: selected._id, ...values }).unwrap();
      toast.success('Application sent! Thank you for applying.');
      reset(); setSelected(null);
    } catch (err) {
      toast.error(err?.data?.message || 'Could not apply. Please try again.');
    }
  };

  return (
    <>
      <SEO title="Careers" path="/careers" />
      <PageHero title="Careers at DCC Infotech" subtitle="Join a team that's shaping the next generation of tech talent." crumbs={[{ label: 'Careers' }]}
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=80" />
      <section className="section-pad bg-white">
        <div className="container-main max-w-4xl">
          {isLoading ? (
            <p className="text-gray-400">Loading openings…</p>
          ) : jobs.length === 0 ? (
            <p className="text-center text-gray-400 py-10">No open positions right now. Check back soon!</p>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl text-oxford">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        {job.experience && <span className="flex items-center gap-1"><Clock size={14} /> {job.experience}</span>}
                      </div>
                    </div>
                    <Button onClick={() => setSelected(job)} variant="outline" className="!py-2">Apply</Button>
                  </div>
                  {job.description && <p className="text-sm text-gray-600 mt-3">{job.description}</p>}
                  {job.salary && <div className="mt-2"><Badge color="success">{job.salary}</Badge></div>}
                </div>
              ))}
            </div>
          )}

          {selected && (
            <div className="fixed inset-0 z-[400] bg-black/50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
              <div className="bg-white rounded-lg p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <h3 className="font-display text-xl text-oxford mb-1">Apply: {selected.title}</h3>
                <p className="text-sm text-gray-500 mb-5">Fill in your details and we'll get back to you.</p>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <Input label="Name *" id="cname" {...register('name')} error={errors.name?.message} />
                  <Input label="Email *" id="cemail" type="email" {...register('email')} error={errors.email?.message} />
                  <Input label="Phone *" id="cphone" type="tel" {...register('phone')} error={errors.phone?.message} />
                  <Input label="Message" id="cmessage" as="textarea" rows={3} {...register('message')} error={errors.message?.message} />
                  <div className="flex gap-3">
                    <Button type="submit" disabled={applying}>{applying ? 'Sending…' : 'Submit application'}</Button>
                    <Button type="button" variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
