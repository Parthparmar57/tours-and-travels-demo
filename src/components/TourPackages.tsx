import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Star, MapPin, Calendar, Users } from 'lucide-react';
import { supabase, TourPackage } from '../lib/supabase';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function TourPackages() {
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      const { data, error } = await supabase
        .from('tour_packages')
        .select('*')
        .limit(10);

      if (error) {
        console.error('Error fetching packages:', error);
      } else {
        setPackages(data || []);
      }
      setLoading(false);
    };

    fetchPackages();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="tours" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Tour Packages
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Handpicked adventures across the globe
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {packages.map((pkg) => (
              <SwiperSlide key={pkg.id}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-slate-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow h-full"
                >
                  <div className="relative overflow-hidden h-64">
                    <motion.img
                      src={pkg.image_url}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                      ${Math.round(pkg.price_per_person)}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                      {pkg.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {pkg.description}
                    </p>

                    <div className="space-y-2 mb-4 text-sm text-gray-300">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-blue-400" />
                        <span>{pkg.duration_days} Days</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-blue-400" />
                        <span>Up to {pkg.max_travelers} people</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-400 mb-2">Activities:</p>
                      <div className="flex flex-wrap gap-1">
                        {pkg.included_activities.slice(0, 2).map((activity, idx) => (
                          <span
                            key={idx}
                            className="bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
