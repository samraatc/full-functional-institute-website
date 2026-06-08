import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { useGetTestimonialsQuery } from '../../api/miscApi';

export default function TestimonialsCarousel() {
  const { data, isLoading } = useGetTestimonialsQuery();
  const items = data?.data || [];
  if (!isLoading && items.length === 0) return null;

  return (
    <section className="section-pad bg-white">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="kicker justify-center">Student voices</span>
          <h2 className="font-display text-3xl sm:text-4xl text-oxford mt-3">What our students say</h2>
        </div>

        {isLoading ? (
          <div className="skeleton h-56 max-w-3xl mx-auto rounded-lg" />
        ) : (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="!pb-12"
          >
            {items.map((t) => (
              <SwiperSlide key={t._id} className="h-auto">
                <figure className="bg-primary-50 rounded-lg p-6 h-full flex flex-col">
                  <Quote className="text-primary-300 mb-3" size={28} />
                  <blockquote className="text-gray-600 leading-relaxed flex-1">{t.comment}</blockquote>
                  <div className="flex items-center gap-1 mt-4 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill={i < t.rating ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                  <figcaption className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200">
                    {t.photo?.url ? (
                      <img src={t.photo.url} alt={t.studentName} className="w-11 h-11 rounded-full object-cover" loading="lazy" />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-oxford text-white flex items-center justify-center font-semibold">
                        {t.studentName?.[0]}
                      </div>
                    )}
                    <div>
                      <div className="font-semibold text-oxford">{t.studentName}</div>
                      <div className="text-xs text-gray-500">{t.courseName}</div>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
