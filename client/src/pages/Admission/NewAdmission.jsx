import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useGetCoursesQuery } from '../../api/courseApi';
import { useSubmitAdmissionMutation } from '../../api/admissionApi';

const schema = z.object({
  studentName: z.string().min(2, 'Enter your full name'),
  fatherName: z.string().optional(),
  dob: z.string().min(1, 'Date of birth is required'),
  gender: z.string().optional(),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  courseId: z.string().min(1, 'Please choose a course'),
  district: z.string().optional(),
  state: z.string().optional(),
  address: z.string().min(5, 'Enter your address'),
});

export default function NewAdmission() {
  const { data: coursesData } = useGetCoursesQuery({ limit: 60, isActive: true });
  const courses = coursesData?.data || [];
  const [submitAdmission, { isLoading, isSuccess, data: result }] = useSubmitAdmissionMutation();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema), defaultValues: { state: 'Bihar' },
  });

  const onSubmit = async (values) => {
    try {
      await submitAdmission(values).unwrap();
      toast.success('Admission submitted successfully!');
      reset({ state: 'Bihar' });
    } catch (err) {
      toast.error(err?.data?.message || 'Submission failed. Please try again.');
    }
  };

  if (isSuccess) {
    const regNo = result?.data?.regNo;
    return (
      <>
        <SEO title="Admission submitted" />
        <PageHero title="Admission received" crumbs={[{ label: 'Admission' }]} />
        <section className="section-pad bg-white">
          <div className="container-main max-w-xl text-center">
            <CheckCircle2 size={56} className="text-success mx-auto mb-4" />
            <h2 className="font-display text-2xl text-oxford mb-2">Thank you for applying!</h2>
            <p className="text-gray-600">We have received your admission enquiry. Our team will contact you shortly.</p>
            {regNo && (
              <p className="mt-4 inline-block bg-primary-50 px-5 py-3 rounded-md font-mono text-primary-800 font-semibold">
                Reg No: {regNo}
              </p>
            )}
            <div className="mt-8"><Button to="/courses" variant="outline">Browse more courses</Button></div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO title="Apply for admission" path="/admission" />
      <PageHero
        title="Apply for admission"
        subtitle="Fill in your details and our team will get in touch to complete your enrolment."
        crumbs={[{ label: 'Admission' }]}
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=80"
      />
      <section className="section-pad bg-white">
        <div className="container-main max-w-3xl">
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Full name *" id="studentName" {...register('studentName')} error={errors.studentName?.message} />
            <Input label="Father's name" id="fatherName" {...register('fatherName')} error={errors.fatherName?.message} />
            <Input label="Date of birth *" id="dob" type="date" {...register('dob')} error={errors.dob?.message} />
            <Input label="Gender" id="gender" as="select" {...register('gender')} error={errors.gender?.message}>
              <option value="">Select…</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Input>
            <Input label="Email *" id="email" type="email" {...register('email')} error={errors.email?.message} />
            <Input label="Phone *" id="phone" type="tel" {...register('phone')} error={errors.phone?.message} />
            <div className="sm:col-span-2">
              <Input label="Course *" id="courseId" as="select" {...register('courseId')} error={errors.courseId?.message}>
                <option value="">Choose a course…</option>
                {courses.map((c) => <option key={c._id} value={c._id}>{c.title} ({c.duration})</option>)}
              </Input>
            </div>
            <Input label="District" id="district" {...register('district')} error={errors.district?.message} />
            <Input label="State" id="state" {...register('state')} error={errors.state?.message} />
            <div className="sm:col-span-2">
              <Input label="Address *" id="address" as="textarea" rows={3} {...register('address')} error={errors.address?.message} />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? 'Submitting…' : 'Submit application'}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
