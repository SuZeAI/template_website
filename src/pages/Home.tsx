import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BarChart3, Users, MessageSquare, Zap, Cpu, ChevronRight, ArrowRight } from 'lucide-react';

export const Home = () => (
  <div className="pt-32">
    {/* Hero Section */}
    <section className="container mx-auto px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 rounded-full">
          AI-Powered Business Intelligence
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">
          Biến dữ liệu thô thành <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">quyết định chiến lược</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
          ZenithAI giúp bạn phân tích hàng tỷ dòng dữ liệu chỉ bằng ngôn ngữ tự nhiên. 
          Không cần SQL, không cần chờ đợi đội ngũ kỹ thuật.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/contact" 
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2"
          >
            Bắt đầu miễn phí <ArrowRight size={20} />
          </Link>
          <button 
            onClick={() => {
              const content = "ZenithAI Product Brochure\n\nTransform raw data into strategic decisions.\nVisit us at: " + window.location.origin;
              const blob = new Blob([content], { type: 'text/plain' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'ZenithAI_Brochure.txt';
              a.click();
              window.URL.revokeObjectURL(url);
            }}
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Tải Brochure (PDF)
          </button>
        </div>
      </motion.div>

      {/* Hero Image / Dashboard Preview */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 relative max-w-5xl mx-auto"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-20"></div>
        <div className="relative bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
          <img 
            src="https://picsum.photos/seed/dashboard/1200/800" 
            alt="ZenithAI Dashboard" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8 bg-white/80 backdrop-blur-md p-6 rounded-xl border border-white/50 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <BarChart3 size={24} />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Doanh thu dự kiến Q3</p>
                <p className="text-2xl font-bold text-slate-900">+24.5% tăng trưởng</p>
              </div>
            </div>
            <div className="hidden md:block h-10 w-px bg-slate-200"></div>
            <div className="hidden md:flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
                <Users size={24} />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Khách hàng mới</p>
                <p className="text-2xl font-bold text-slate-900">1,240 users</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>

    {/* Trusted By */}
    <section className="py-20 border-y border-slate-100 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-12">
          Được tin dùng bởi các tập đoàn hàng đầu
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
          <div className="text-2xl font-black text-slate-900">TECHCORP</div>
          <div className="text-2xl font-black text-slate-900">GLOBALFLOW</div>
          <div className="text-2xl font-black text-slate-900">DATAWAVE</div>
          <div className="text-2xl font-black text-slate-900">NEXUS</div>
          <div className="text-2xl font-black text-slate-900">VANTAGE</div>
        </div>
      </div>
    </section>

    {/* Features Preview */}
    <section className="py-32 container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Tại sao chọn ZenithAI?
          </h2>
          <p className="text-lg text-slate-600">
            Chúng tôi không chỉ cung cấp biểu đồ. Chúng tôi cung cấp câu trả lời.
          </p>
        </div>
        <Link to="/product" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
          Khám phá tất cả tính năng <ChevronRight size={20} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <MessageSquare className="text-indigo-600" />,
            title: "Hỏi đáp bằng ngôn ngữ tự nhiên",
            desc: "Chỉ cần gõ 'Doanh thu tháng trước theo khu vực' và nhận ngay biểu đồ phân tích."
          },
          {
            icon: <Zap className="text-amber-500" />,
            title: "Phân tích thời gian thực",
            desc: "Kết nối trực tiếp với nguồn dữ liệu của bạn. Không còn độ trễ trong việc báo cáo."
          },
          {
            icon: <Cpu className="text-violet-600" />,
            title: "Dự báo thông minh (Forecasting)",
            desc: "Sử dụng Machine Learning để dự đoán xu hướng tương lai dựa trên dữ liệu lịch sử."
          }
        ].map((feature, i) => (
          <div key={i} className="p-8 bg-white border border-slate-100 rounded-3xl hover:shadow-xl hover:shadow-indigo-50 transition-all group">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);
