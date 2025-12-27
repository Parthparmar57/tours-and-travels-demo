import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Wifi, AirVent, Users, Check } from 'lucide-react';
import { supabase, Vehicle } from '../lib/supabase';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedSeating, setSelectedSeating] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('seating_capacity', { ascending: true });

      if (error) {
        console.error('Error fetching vehicles:', error);
      } else {
        setVehicles(data || []);
        if (data && data.length > 0) {
          setSelectedSeating(data[0].seating_capacity);
        }
      }
      setLoading(false);
    };

    fetchVehicles();
  }, []);

  const filteredVehicles = selectedSeating
    ? vehicles.filter((v) => v.seating_capacity === selectedSeating)
    : vehicles;

  const seatings = [...new Set(vehicles.map((v) => v.seating_capacity))].sort();

  return (
    <section id="vehicles" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Premium Vehicle Fleet
          </h2>
          <p className="text-gray-400 text-lg">
            Choose the perfect vehicle for your journey
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {seatings.map((seating) => (
            <motion.button
              key={seating}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSeating(seating)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedSeating === seating
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              <Users className="inline mr-2" size={20} />
              {seating}-Seater
            </motion.button>
          ))}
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
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {filteredVehicles.map((vehicle) => (
              <SwiperSlide key={vehicle.id}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow h-full flex flex-col"
                >
                  <div className="relative overflow-hidden h-64">
                    <motion.img
                      src={vehicle.image_url}
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm"
                    >
                      Available
                    </motion.div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {vehicle.name}
                    </h3>

                    <div className="mb-4">
                      <p className="text-3xl font-bold text-blue-400">
                        ${Math.round(vehicle.daily_rate)}/day
                      </p>
                    </div>

                    <div className="space-y-3 mb-4 flex-grow">
                      <div className="flex items-center gap-3 text-gray-300">
                        <Users size={18} className="text-blue-400" />
                        <span>Seats: {vehicle.seating_capacity}</span>
                      </div>
                      {vehicle.ac && (
                        <div className="flex items-center gap-3 text-gray-300">
                          <AirVent size={18} className="text-blue-400" />
                          <span>Air Conditioning</span>
                        </div>
                      )}
                      {vehicle.wifi && (
                        <div className="flex items-center gap-3 text-gray-300">
                          <Wifi size={18} className="text-blue-400" />
                          <span>WiFi Enabled</span>
                        </div>
                      )}
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-400 mb-2">Features:</p>
                      <div className="space-y-1">
                        {vehicle.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                            <Check size={14} className="text-green-400" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                    >
                      Reserve Now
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
