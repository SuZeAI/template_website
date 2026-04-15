export const About = () => (
  <div className="pt-32 pb-20">
    <section className="container mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row gap-20 items-center mb-32">
        <div className="flex-1">
          <h1 className="text-5xl font-bold text-slate-900 mb-8">Sứ mệnh của chúng tôi</h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-6">
            Tại ZenithAI, chúng tôi tin rằng dữ liệu không nên là đặc quyền của những người biết code. 
            Sứ mệnh của chúng tôi là dân chủ hóa dữ liệu, giúp mọi nhân viên trong doanh nghiệp đều có thể trở thành một nhà phân tích.
          </p>
          <p className="text-lg text-slate-500 italic border-l-4 border-indigo-600 pl-6 py-2">
            "Chúng tôi xây dựng tương lai nơi con người và AI cộng tác để tạo ra những giá trị kinh doanh đột phá."
          </p>
        </div>
        <div className="flex-1 relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
          <img src="https://picsum.photos/seed/team/800/600" alt="Team" className="relative rounded-3xl shadow-2xl" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div className="text-center mb-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">Đội ngũ lãnh đạo</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Alex Nguyen", role: "CEO & Founder", img: "https://i.pravatar.cc/300?u=alex" },
            { name: "Sarah Tran", role: "CTO", img: "https://i.pravatar.cc/300?u=sarah" },
            { name: "David Le", role: "Head of AI", img: "https://i.pravatar.cc/300?u=david" },
            { name: "Elena Pham", role: "Product Design", img: "https://i.pravatar.cc/300?u=elena" }
          ].map((member, i) => (
            <div key={i} className="text-center">
              <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-6 grayscale hover:grayscale-0 transition-all border-4 border-white shadow-lg" referrerPolicy="no-referrer" />
              <h4 className="font-bold text-slate-900">{member.name}</h4>
              <p className="text-sm text-slate-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);
