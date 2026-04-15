import { ChevronRight } from 'lucide-react';

export const Product = () => (
  <div className="pt-32 pb-20">
    <section className="container mx-auto px-6 py-20">
      <div className="max-w-3xl mb-20">
        <h1 className="text-5xl font-bold text-slate-900 mb-8">Tính năng & Công nghệ</h1>
        <p className="text-xl text-slate-600">
          Khám phá cách ZenithAI định nghĩa lại việc phân tích dữ liệu doanh nghiệp.
        </p>
      </div>

      <div className="space-y-32">
        {/* Feature 1 */}
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="flex-1">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold mb-6">01</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">AI Semantic Layer</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Công nghệ độc quyền giúp AI hiểu được ngữ nghĩa của dữ liệu doanh nghiệp. 
              Nó biết sự khác biệt giữa 'Doanh thu' và 'Lợi nhuận gộp' trong bối cảnh cụ thể của bạn.
            </p>
            <ul className="space-y-4">
              {['Tự động mapping schema', 'Xử lý ngôn ngữ tự nhiên (NLP)', 'Học hỏi từ phản hồi người dùng'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <div className="w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                    <ChevronRight size={12} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 bg-slate-100 rounded-3xl aspect-square overflow-hidden">
            <img src="https://picsum.photos/seed/ai-tech/800/800" alt="AI Tech" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-20">
          <div className="flex-1">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold mb-6">02</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Kết nối đa nguồn (Multi-source)</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Hợp nhất dữ liệu từ SQL, NoSQL, Google Sheets, Salesforce và hàng trăm ứng dụng khác vào một nơi duy nhất.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['PostgreSQL', 'MongoDB', 'Salesforce', 'BigQuery', 'Shopify', 'HubSpot'].map((source, i) => (
                <div key={i} className="p-4 bg-white border border-slate-200 rounded-xl text-center font-medium text-slate-600">
                  {source}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 bg-slate-100 rounded-3xl aspect-square overflow-hidden">
            <img src="https://picsum.photos/seed/data-connect/800/800" alt="Data Connect" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  </div>
);
