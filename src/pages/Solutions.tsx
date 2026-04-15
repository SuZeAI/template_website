export const Solutions = () => (
  <div className="pt-32 pb-20">
    <section className="container mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl font-bold text-slate-900 mb-8">Giải pháp cho mọi ngành nghề</h1>
        <p className="text-xl text-slate-600">
          ZenithAI được tùy chỉnh để giải quyết những thách thức đặc thù của từng lĩnh vực.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          {
            title: "Thương mại điện tử (E-commerce)",
            desc: "Theo dõi tỷ lệ chuyển đổi, dự báo tồn kho và phân tích hành vi khách hàng theo thời gian thực.",
            tags: ["Inventory Control", "Customer LTV", "Churn Prediction"]
          },
          {
            title: "Tài chính & Ngân hàng (Fintech)",
            desc: "Phát hiện gian lận, quản lý rủi ro và tối ưu hóa danh mục đầu tư bằng AI.",
            tags: ["Fraud Detection", "Risk Assessment", "Compliance"]
          },
          {
            title: "Sản xuất & Logistics",
            desc: "Tối ưu hóa chuỗi cung ứng, bảo trì dự báo và quản lý hiệu suất thiết bị (OEE).",
            tags: ["Supply Chain", "Predictive Maintenance", "OEE"]
          },
          {
            title: "Marketing Agency",
            desc: "Hợp nhất báo cáo từ đa kênh (FB, Google, TikTok) và chứng minh ROI cho khách hàng.",
            tags: ["Multi-channel Attribution", "ROI Tracking", "Automated Reporting"]
          }
        ].map((sol, i) => (
          <div key={i} className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{sol.title}</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">{sol.desc}</p>
            <div className="flex flex-wrap gap-2">
              {sol.tags.map((tag, j) => (
                <span key={j} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
