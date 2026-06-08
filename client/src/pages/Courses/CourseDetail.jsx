import { useParams, Link } from 'react-router-dom';
import { Clock, BookOpen, GraduationCap, CheckCircle2, ArrowRight, IndianRupee } from 'lucide-react';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import { DetailSkeleton } from '../../components/common/PageSkeleton';
import Button from '../../components/ui/Button';
import { useGetCourseBySlugQuery } from '../../api/courseApi';

const CAT_LABEL = { computer: 'Computer course', university: 'University course', vocational: 'Vocational course' };

export default function CourseDetail() {
  const { slug } = useParams();
  const { data, isLoading, isError } = useGetCourseBySlugQuery(slug);
  const course = data?.data;

  if (isLoading) return <DetailSkeleton />;
  if (isError || !course) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-display text-3xl text-oxford mb-2">Course not found</h1>
        <Link to="/courses" className="ox-arrow-link mt-3">Back to all courses</Link>
      </div>
    );
  }

  const fee = course?.fees?.lumpsum;
  const feeDisplay = fee ? `₹${Number(fee).toLocaleString('en-IN')}` : 'Contact us';

  return (
    <>
      <SEO title={course.title} description={course.description} path={`/courses/${slug}`} />
      <PageHero
        title={course.title}
        subtitle={CAT_LABEL[course.category]}
        crumbs={[{ label: 'Courses', href: '/courses' }, { label: course.title }]}
        image={course.thumbnail || 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=2000&q=80'}
      />

      <section className="section-pad bg-white">
        <div className="container-main grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl text-oxford mb-3">About this course</h2>
            <p className="text-gray-600 leading-relaxed">{course.description || 'Detailed description coming soon.'}</p>

            {course.modules?.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl text-oxford mb-4 flex items-center gap-2"><BookOpen size={22} /> What you'll learn</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {course.modules.map((m, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle2 size={18} className="text-primary-600 mt-0.5 flex-shrink-0" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course.eligibility && (
              <div className="mt-10">
                <h2 className="font-display text-2xl text-oxford mb-3 flex items-center gap-2"><GraduationCap size={22} /> Eligibility</h2>
                <p className="text-gray-600">{course.eligibility}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-primary-50 rounded-lg p-6 lg:sticky lg:top-28">
              <div className="space-y-4">
                <Row icon={IndianRupee} label="Total fees" value={feeDisplay} />
                <Row icon={Clock} label="Duration" value={course.duration} />
                {course.fees?.instalment && <Row icon={IndianRupee} label="Instalment" value={course.fees.instalment} />}
                {course.code && <Row icon={BookOpen} label="Course code" value={course.code} />}
              </div>
              <Button to="/admission" className="w-full mt-6">Apply for this course <ArrowRight size={16} /></Button>
              <Link to="/contact" className="block text-center text-sm font-semibold text-primary-700 mt-3 hover:text-primary-800">Have a question? Contact us</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-primary-100 pb-3 last:border-0">
      <span className="flex items-center gap-2 text-sm text-gray-500"><Icon size={16} /> {label}</span>
      <span className="font-semibold text-oxford text-right">{value}</span>
    </div>
  );
}
