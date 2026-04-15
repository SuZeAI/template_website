import { MessageSquare, Globe } from 'lucide-react';

export const Contact = () => (
  <div className="pt-32 pb-20">
    <section className="container mx-auto px-6 py-20">
      <div className="max-w-5xl mx-auto bg-white border border-slate-100 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="flex-1 p-12 md:p-20 bg-slate-900 text-white">
          <h1 className="text-4xl font-bold mb-8">Hãy cùng trò chuyện</h1>
          <p className="text-slate-400 mb-12 text-lg">
            Bạn có câu hỏi? Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <MessageSquare size={24} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Email</p>
                <p className="text-lg">hello@zenithai.com</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Globe size={24} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Văn phòng</p>
                <p className="text-lg">Tòa nhà Bitexco, Quận 1, TP.HCM</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-12 md:p-20">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900">Họ và tên</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all" placeholder="Nguyễn Văn A" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900">Email công việc</label>
                <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all" placeholder="name@company.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Ngành nghề</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all">
                <option>SaaS / Technology</option>
                <option>E-commerce</option>
                <option>Finance</option>
                <option>Manufacturing</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Lời nhắn</label>
              <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all" placeholder="Bạn cần chúng tôi giúp gì?"></textarea>
            </div>
            <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              Gửi yêu cầu
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
);
