import { Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const Pricing = () => (
  <div className="pt-32 pb-20">
    <section className="container mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl font-bold text-slate-900 mb-8">Gói dịch vụ linh hoạt</h1>
        <p className="text-xl text-slate-600">
          Chọn gói phù hợp với quy mô doanh nghiệp của bạn. Hủy bất cứ lúc nào.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: "Starter",
            price: "0",
            desc: "Cho cá nhân và dự án nhỏ",
            features: ["5 kết nối dữ liệu", "1,000 câu hỏi AI/tháng", "Báo cáo cơ bản", "Hỗ trợ cộng đồng"]
          },
          {
            name: "Professional",
            price: "99",
            desc: "Cho các startup đang tăng trưởng",
            features: ["Không giới hạn kết nối", "10,000 câu hỏi AI/tháng", "Dự báo thông minh", "Hỗ trợ ưu tiên", "Tùy chỉnh Dashboard"],
            popular: true
          },
          {
            name: "Enterprise",
            price: "Custom",
            desc: "Cho các tập đoàn lớn",
            features: ["Hạ tầng riêng biệt", "Không giới hạn câu hỏi", "Đào tạo AI riêng", "Quản lý bảo mật nâng cao", "Account Manager riêng"]
          }
        ].map((plan, i) => (
          <div key={i} className={cn(
            "p-10 rounded-[2.5rem] border transition-all flex flex-col",
            plan.popular ? "bg-slate-900 text-white border-slate-900 shadow-2xl scale-105 z-10" : "bg-white text-slate-900 border-slate-100"
          )}>
            {plan.popular && <span className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-6 self-start">Phổ biến nhất</span>}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className={cn("text-sm mb-8", plan.popular ? "text-slate-400" : "text-slate-500")}>{plan.desc}</p>
            <div className="mb-10">
              <span className="text-5xl font-bold">${plan.price}</span>
              {plan.price !== "Custom" && <span className="text-sm opacity-60">/tháng</span>}
            </div>
            <ul className="space-y-4 mb-10 flex-1">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-sm">
                  <Zap size={14} className={plan.popular ? "text-indigo-400" : "text-indigo-600"} />
                  {f}
                </li>
              ))}
            </ul>
            <button className={cn(
              "w-full py-4 rounded-full font-bold transition-all",
              plan.popular ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "bg-slate-100 hover:bg-slate-200 text-slate-900"
            )}>
              {plan.price === "Custom" ? "Liên hệ Sales" : "Bắt đầu ngay"}
            </button>
          </div>
        ))}
      </div>
    </section>
  </div>
);
