import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Blog = () => (
  <div className="pt-32 pb-20">
    <section className="container mx-auto px-6 py-20">
      <div className="flex justify-between items-end mb-16">
        <h1 className="text-5xl font-bold text-slate-900">Tài nguyên & Blog</h1>
        <div className="hidden md:flex gap-4">
          {['Tất cả', 'Hướng dẫn', 'Case Study', 'Công nghệ'].map((cat, i) => (
            <button key={i} className={cn(
              "px-6 py-2 rounded-full text-sm font-medium border",
              i === 0 ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            )}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            title: "Cách AI đang thay đổi bộ mặt của Business Intelligence năm 2026",
            date: "05/04/2026",
            author: "Alex Nguyen",
            img: "https://picsum.photos/seed/blog1/600/400"
          },
          {
            title: "Case Study: TechCorp tăng 40% hiệu suất nhờ ZenithAI",
            date: "02/04/2026",
            author: "Sarah Tran",
            img: "https://picsum.photos/seed/blog2/600/400"
          },
          {
            title: "Hướng dẫn kết nối dữ liệu từ Salesforce vào ZenithAI trong 5 phút",
            date: "28/03/2026",
            author: "David Le",
            img: "https://picsum.photos/seed/blog3/600/400"
          }
        ].map((post, i) => (
          <Link key={i} to="/blog" className="group">
            <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">{post.date} • {post.author}</p>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
              {post.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  </div>
);
