import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { Phone, Mail, MapPin } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useSubmitContactMutation } from '../api/miscApi';
import { useSiteSettings } from '../hooks/useSiteSettings';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(5, 'Please write a short message'),
});

export default function Contact() {
  const { s } = useSiteSettings();
  const [submitContact, { isLoading }] = useSubmitContactMutation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    try {
      await submitContact({ ...values, source: 'contact-page' }).unwrap();
      toast.success('Message sent! We will get back to you soon.');
      reset();
    } catch (err) {
      toast.error(err?.data?.message || 'Could not send message. Please try again.');
    }
  };

  return (
    <>
      <SEO title="Contact us" path="/contact" />
      <PageHero title="Get in touch" subtitle="Questions about courses, admission or franchise? We'd love to help." crumbs={[{ label: 'Contact' }]}
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2000&q=80" />
      <section className="section-pad bg-white">
        <div className="container-main grid lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            <InfoRow icon={Phone} label="Phone" value={s('contact.phone')} href={`tel:${s('contact.phone')}`} />
            <InfoRow icon={Mail} label="Email" value={s('contact.email')} href={`mailto:${s('contact.email')}`} />
            <InfoRow icon={MapPin} label="Address" value={s('contact.address')} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Name *" id="name" {...register('name')} error={errors.name?.message} />
            <Input label="Email *" id="email" type="email" {...register('email')} error={errors.email?.message} />
            <Input label="Phone" id="phone" type="tel" {...register('phone')} error={errors.phone?.message} />
            <Input label="Subject" id="subject" {...register('subject')} error={errors.subject?.message} />
            <div className="sm:col-span-2">
              <Input label="Message *" id="message" as="textarea" rows={5} {...register('message')} error={errors.message?.message} />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={isLoading}>{isLoading ? 'Sending…' : 'Send message'}</Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon: Icon, label, value, href }) {
  const inner = (
    <div className="flex items-start gap-3">
      <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center flex-shrink-0"><Icon size={20} /></div>
      <div>
        <div className="text-xs uppercase tracking-wide text-gray-400 font-semibold">{label}</div>
        <div className="text-oxford font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block hover:opacity-80">{inner}</a> : inner;
}
