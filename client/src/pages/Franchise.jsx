import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { Building2, TrendingUp, Users, HeartHandshake, CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useApplyFranchiseMutation } from '../api/miscApi';

const schema = z.object({
  ownerName: z.string().min(2, 'Enter your name'),
  orgName: z.string().min(2, 'Enter your organisation / centre name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(10, 'Enter a valid phone'),
  district: z.string().min(2, 'District is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().optional(),
  address: z.string().optional(),
  message: z.string().optional(),
});

const PERKS = [
  { icon: TrendingUp, title: 'Proven model', text: 'A trusted brand and a curriculum that delivers results.' },
  { icon: Users, title: 'Training & support', text: 'Faculty training, marketing material and operational guidance.' },
  { icon: HeartHandshake, title: 'Shared growth', text: 'Grow with us as a long-term education partner.' },
];

export default function Franchise() {
  const [applyFranchise, { isLoading, isSuccess }] = useApplyFranchiseMutation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    try {
      await applyFranchise(values).unwrap();
      toast.success('Franchise enquiry submitted! Our team will reach out.');
      reset();
    } catch (err) {
      toast.error(err?.data?.message || 'Could not submit. Please try again.');
    }
  };

  return (
    <>
      <SEO title="Franchise" path="/franchise" />
      <PageHero title="Become a franchise partner" subtitle="Bring quality IT education to your town with the DCC Infotech brand." crumbs={[{ label: 'Franchise' }]}
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80" />

      <section className="section-pad bg-white">
        <div className="container-main grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {PERKS.map((p) => (
            <div key={p.title} className="bg-primary-50 rounded-lg p-6">
              <div className="w-12 h-12 rounded-full bg-white text-primary-700 flex items-center justify-center mb-4"><p.icon size={24} /></div>
              <h3 className="font-display text-xl text-oxford mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="container-main max-w-3xl">
          {isSuccess ? (
            <div className="text-center bg-green-50 border border-green-200 rounded-lg p-10">
              <CheckCircle2 size={48} className="text-success mx-auto mb-3" />
              <h2 className="font-display text-2xl text-oxford">Enquiry received</h2>
              <p className="text-gray-600 mt-2">Thank you for your interest. We'll be in touch shortly.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-6"><Building2 className="text-primary-700" /><h2 className="font-display text-2xl text-oxford">Enquire now</h2></div>
              <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label="Your name *" id="ownerName" {...register('ownerName')} error={errors.ownerName?.message} />
                <Input label="Centre / organisation *" id="orgName" {...register('orgName')} error={errors.orgName?.message} />
                <Input label="Email *" id="email" type="email" {...register('email')} error={errors.email?.message} />
                <Input label="Phone *" id="phone" type="tel" {...register('phone')} error={errors.phone?.message} />
                <Input label="District *" id="district" {...register('district')} error={errors.district?.message} />
                <Input label="State *" id="state" {...register('state')} error={errors.state?.message} />
                <Input label="Pincode" id="pincode" {...register('pincode')} error={errors.pincode?.message} />
                <Input label="Address" id="address" {...register('address')} error={errors.address?.message} />
                <div className="sm:col-span-2">
                  <Input label="Message" id="message" as="textarea" rows={3} {...register('message')} error={errors.message?.message} />
                </div>
                <div className="sm:col-span-2"><Button type="submit" disabled={isLoading}>{isLoading ? 'Submitting…' : 'Submit enquiry'}</Button></div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
