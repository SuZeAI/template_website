import { Link } from 'react-router-dom';
import { Zap, Twitter, Linkedin, Github } from 'lucide-react';

export const Footer = () => (
  <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Zap size={18} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">ZenithAI</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Nền tảng BI thế hệ mới giúp doanh nghiệp khai phá sức mạnh từ dữ liệu thông qua trí tuệ nhân tạo.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
              <Linkedin size={18} />
            </a>
            <a href="#" className="p-2 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
              <Github size={18} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-900 mb-6">Sản phẩm</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/product" className="hover:text-indigo-600">Tính năng AI</Link></li>
            <li><Link to="/product" className="hover:text-indigo-600">Kết nối dữ liệu</Link></li>
            <li><Link to="/product" className="hover:text-indigo-600">Báo cáo tự động</Link></li>
            <li><Link to="/pricing" className="hover:text-indigo-600">Bảng giá</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6">Công ty</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/about" className="hover:text-indigo-600">Về chúng tôi</Link></li>
            <li><Link to="/about" className="hover:text-indigo-600">Tuyển dụng</Link></li>
            <li><Link to="/blog" className="hover:text-indigo-600">Tin tức</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600">Liên hệ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-6">Hỗ trợ</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/blog" className="hover:text-indigo-600">Tài liệu hướng dẫn</Link></li>
            <li><Link to="/blog" className="hover:text-indigo-600">Cộng đồng</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600">Trung tâm trợ giúp</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600">API Status</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400">© 2026 ZenithAI Inc. Tất cả quyền được bảo lưu.</p>
        <div className="flex gap-8 text-xs text-slate-400">
          <a href="#" className="hover:text-slate-600">Điều khoản dịch vụ</a>
          <a href="#" className="hover:text-slate-600">Chính sách bảo mật</a>
          <a href="#" className="hover:text-slate-600">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);
