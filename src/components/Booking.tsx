import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import { supabase, TourPackage, Vehicle, Booking } from '../lib/supabase';

export default function BookingSection() {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    tour_package_id: '',
    vehicle_id: '',
    travelers_count: 1,
    travel_date: '',
    special_requests: '',
  });

  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const [pkgRes, vehicleRes] = await Promise.all([
        supabase.from('tour_packages').select('*').limit(10),
        supabase.from('vehicles').select('*'),
      ]);

      if (pkgRes.data) setPackages(pkgRes.data);
      if (vehicleRes.data) setVehicles(vehicleRes.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (
      !formData.customer_name ||
      !formData.customer_email ||
      !formData.tour_package_id ||
      !formData.travel_date
    ) {
      setError('Please fill in all required fields');
      setSubmitting(false);
      return;
    }

    const selectedPackage = packages.find(
      (p) => p.id === formData.tour_package_id
    );
    const selectedVehicle = vehicles.find(
      (v) => v.id === formData.vehicle_id
    );

    const totalPrice =
      (selectedPackage?.price_per_person || 0) * formData.travelers_count +
      ((selectedVehicle?.daily_rate || 0) * 7);

    const bookingData = {
      ...formData,
      total_price: totalPrice,
    };

    const { error: dbError } = await supabase
      .from('bookings')
      .insert([bookingData]);

    if (dbError) {
      setError('Failed to submit booking. Please try again.');
      console.error('Booking error:', dbError);
    } else {
      setSubmitted(true);
      setFormData({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        tour_package_id: '',
        vehicle_id: '',
        travelers_count: 1,
        travel_date: '',
        special_requests: '',
      });

      setTimeout(() => setSubmitted(false), 5000);
    }

    setSubmitting(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="booking" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start Your Adventure
          </h2>
          <p className="text-gray-400 text-lg">
            Book your dream vacation today
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <motion.div variants={itemVariants} className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/20 rounded-lg mt-1">
                  <Phone className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Call Us
                  </h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                  <p className="text-gray-400 text-sm">Mon - Fri, 9am - 6pm EST</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/20 rounded-lg mt-1">
                  <Mail className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Email Us
                  </h3>
                  <p className="text-gray-400">hello@travelhub.com</p>
                  <p className="text-gray-400 text-sm">We reply within 24 hours</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/20 rounded-lg mt-1">
                  <MapPin className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    Visit Us
                  </h3>
                  <p className="text-gray-400">123 Travel Street</p>
                  <p className="text-gray-400">San Francisco, CA 94105</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex items-center gap-3 text-green-300"
              >
                <Check size={20} />
                <span>Booking submitted successfully! We'll be in touch soon.</span>
              </motion.div>
            )}

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-300">
                {error}
              </div>
            )}

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Your name"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="customer_email"
                value={formData.customer_email}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="your@email.com"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Phone
              </label>
              <input
                type="tel"
                name="customer_phone"
                value={formData.customer_phone}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="+1 (555) 000-0000"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Tour *
              </label>
              <select
                name="tour_package_id"
                value={formData.tour_package_id}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="">Choose a tour package</option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title} - ${pkg.price_per_person}/person
                  </option>
                ))}
              </select>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Vehicle
              </label>
              <select
                name="vehicle_id"
                value={formData.vehicle_id}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="">Choose a vehicle (optional)</option>
                {vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.name} - ${vehicle.daily_rate}/day
                  </option>
                ))}
              </select>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Number of Travelers *
                </label>
                <input
                  type="number"
                  name="travelers_count"
                  value={formData.travelers_count}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Travel Date *
                </label>
                <input
                  type="date"
                  name="travel_date"
                  value={formData.travel_date}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </motion.div>
            </div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Special Requests
              </label>
              <textarea
                name="special_requests"
                value={formData.special_requests}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                placeholder="Any special requests or preferences?"
              />
            </motion.div>

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Book Now
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
