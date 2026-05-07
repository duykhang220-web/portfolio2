import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Play, 
  Target, 
  Zap, 
  BarChart3, 
  MessageSquare, 
  Mail, 
  Phone, 
  ArrowUpRight, 
  Menu, 
  X, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Video, 
  Camera, 
  Award,
  Globe,
  Monitor
} from 'lucide-react';

// --- Components ---

const Background = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-neon-cyan z-50 pointer-events-none hidden md:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isPointer ? 1.5 : 1,
        backgroundColor: isPointer ? 'rgba(20, 213, 255, 0.1)' : 'transparent',
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
    />
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Khởi đầu', href: '#hero' },
    { name: 'Dịch vụ', href: '#services' },
    { name: 'Quy trình', href: '#process' },
    { name: 'Sản phẩm', href: '#featured' },
    { name: 'Sự kiện', href: '#events' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-display tracking-tighter flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-neon-cyan rounded-lg flex items-center justify-center text-black">
            <Zap size={20} fill="currentColor" />
          </div>
          <span>DUY KHANG <span className="text-neon-cyan">NGUYEN</span></span>
        </motion.div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-gray-400 hover:text-neon-cyan transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-2 bg-neon-cyan text-black rounded-full font-bold text-sm hover:neon-shadow transition-all"
          >
            Liên hệ ngay
          </motion.a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="absolute top-full left-0 w-full glass p-6 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-medium border-b border-white/5 pb-2"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BentoCard = ({ children, className = "", title = "", subtitle = "", icon: Icon }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`glass rounded-3xl p-6 relative overflow-hidden group ${className}`}
    >
      <div className="relative z-10">
        {Icon && <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4 group-hover:text-neon-cyan transition-colors">
          <Icon size={24} />
        </div>}
        {title && <h3 className="text-xl font-bold font-display mb-1">{title}</h3>}
        {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
        {children}
      </div>
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight size={20} className="text-neon-cyan" />
      </div>
    </motion.div>
  );
};

const VideoCard = ({ title, views, platform, url, desc }: any) => {
  const isTiktok = url.includes('tiktok');
  
  return (
    <div className="glass rounded-3xl overflow-hidden group">
      <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
        <div>
          <h4 className="font-bold text-sm text-neon-cyan line-clamp-1">{title}</h4>
          <p className="text-xs text-gray-500">{platform} • {views} views</p>
        </div>
        <a href={url} target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-neon-cyan hover:text-black transition-all">
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="aspect-[9/16] bg-black/50 relative overflow-hidden">
        {isTiktok ? (
          <iframe
            src={`https://www.tiktok.com/embed/v2/${url.split('/video/')[1]?.split('?')[0]}`}
            className="w-full h-full border-none"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center gap-4">
             <div className="p-4 bg-white/5 rounded-full">
               <Video size={48} className="text-gray-600" />
             </div>
             <p className="text-sm text-gray-400 font-medium">{desc || 'Video Ads / Reviews chất lượng cao'}</p>
             <a href={url} target="_blank" rel="noreferrer" className="px-6 py-2 glass rounded-full text-xs font-bold hover:bg-white/10 transition-all">
               Xem trên Facebook
             </a>
          </div>
        )}
      </div>
    </div>
  );
};

const Marquee = ({ text }: { text: string[] }) => {
  return (
    <div className="relative flex overflow-x-hidden border-y border-white/5 py-4 bg-neon-cyan/5">
      <div className="animate-marquee whitespace-nowrap flex py-2">
        {[...text, ...text].map((t, i) => (
          <span key={i} className="mx-8 text-4xl font-display font-black text-white/20 uppercase">
            {t} <span className="text-neon-cyan">/</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const Portfolio = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.1], [1, 0.9]), { damping: 15, stiffness: 100 });

  const stats = [
    { label: 'Tổng lượt Views', value: '5.2M+' },
    { label: 'Video đạt 1M+', value: '2' },
    { label: 'Dự án hoàn thiện', value: '150+' },
    { label: 'Năm kinh nghiệm', value: '4+' },
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-20 overflow-x-hidden" ref={containerRef}>
      <Background />
      <CustomCursor />
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="hero" className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Hero Bento */}
          <BentoCard className="lg:col-span-8 bg-gradient-to-br from-neon-cyan/10 to-transparent flex flex-col justify-end min-h-[500px]">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
             >
               <span className="inline-block px-4 py-1 glass rounded-full text-xs font-bold text-neon-cyan mb-4 tracking-widest uppercase">
                 Content Strategist
               </span>
               <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-display leading-[0.9] tracking-tighter mb-6">
                 DUY KHANG <br /> <span className="text-gray-500">NGUYEN</span>
               </h1>
               <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-8 leading-relaxed">
                 Tôi xây dựng nội dung không chỉ để có view — mà để tạo ra <span className="text-white font-bold">kết quả kinh doanh thực tế</span>. Vận hành từ insight đến sản xuất 360°.
               </p>
               <div className="flex flex-wrap gap-4">
                 <a href="#featured" className="px-8 py-4 bg-neon-cyan text-black rounded-2xl font-bold flex items-center gap-2 hover:neon-shadow transition-all group">
                   Xem Case Study <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                 </a>
                 <a href="#contact" className="px-8 py-4 glass rounded-2xl font-bold border border-white/5 hover:bg-white/5 transition-all">
                   Liên hệ
                 </a>
               </div>
             </motion.div>
          </BentoCard>

          {/* Profile Bento */}
          <BentoCard className="lg:col-span-4 flex items-center justify-center p-0 overflow-hidden bg-white/5 min-h-[400px]">
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
             {/* Using the workshop MC photo for personality if specific hero isn't here, it shows a professional face */}
             <img 
               src="https://sf-static.upanhlaylink.com/img/image_20260507b2294415a8efdc94b7393764699697f5.jpg" 
               alt="Duy Khang Nguyen" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute bottom-6 left-6 z-20">
               <p className="text-xs uppercase tracking-widest font-bold text-neon-cyan mb-1">Duy Khang</p>
               <h2 className="text-2xl font-bold font-display">Creative Director</h2>
             </div>
          </BentoCard>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          {stats.map((stat, i) => (
            <BentoCard key={i} className="text-center">
              <h3 className="text-3xl md:text-4xl font-black font-display text-neon-cyan mb-1">{stat.value}</h3>
              <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</p>
            </BentoCard>
          ))}
        </div>
      </section>

      <Marquee text={['Strategy', 'Video Production', 'MC Event', 'Workshop', 'Content Pillar', 'KOL Booking', 'Efficiency First']} />

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="container mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-neon-cyan font-bold tracking-widest text-xs uppercase mb-2 block">Value Proposition</span>
            <h2 className="text-4xl md:text-6xl font-black font-display leading-[0.9] tracking-tighter">
              TÔI GIÚP DOANH NGHIỆP <span className="text-gray-500 tracking-normal">—</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BentoCard 
            icon={Target} 
            title="Đánh Đúng Insight" 
            subtitle="Xây dựng nội dung từ insight thật, không phải cảm tính cá nhân."
          />
          <BentoCard 
            icon={Zap} 
            title="Tối Ưu Chuyển Đổi" 
            subtitle="Tạo content có khả năng viral nhưng vẫn tập trung vào việc bán hàng."
          />
          <BentoCard 
            icon={BarChart3} 
            title="Data-Driven" 
            subtitle="Tối ưu hiệu quả dựa trên data và hành vi người dùng thực tế."
          />
        </div>
      </section>

      {/* --- HOW I WORK --- */}
      <section id="process" className="py-24 glass">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black font-display text-center mb-16 tracking-tighter">
            QUY TRÌNH <span className="text-neon-cyan">THỰC THI</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {[
              { id: '01', title: 'Marketing Sync', desc: 'Nhận định hướng từ SEO / Marketing' },
              { id: '02', title: 'Intent Analysis', desc: 'Phân tích search intent & hành vi' },
              { id: '03', title: 'Core Insight', desc: 'Rút insight cốt lõi của khách hàng' },
              { id: '04', title: 'Pillar Strategy', desc: 'Xây dựng Content Pillar hệ thống' },
              { id: '05', title: 'Production', desc: 'Ý tưởng → Quay → Dựng video' },
              { id: '06', title: 'Optimization', desc: 'Đo hiệu quả & tối ưu liên tục' },
            ].map((step, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-6 glass rounded-2xl flex flex-col gap-4 border-l-4 border-neon-cyan/50"
              >
                <span className="text-3xl font-black font-display text-neon-cyan/30">{step.id}</span>
                <div>
                  <h4 className="font-bold mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center text-gray-500 italic">
            "Không làm content theo cảm hứng. Mọi thứ đều có logic."
          </div>
        </div>
      </section>

      {/* --- FEATURED WORKS --- */}
      <section id="featured" className="container mx-auto px-6 py-24">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-tighter mb-4">
            DỰ ÁN <span className="text-neon-cyan">TIÊU BIỂU</span>
          </h2>
          <p className="text-gray-400 max-w-xl">
            Các dự án tôi đã thực hiện từ A-Z với kết quả đo lường được bằng số liệu lượt xem và tỷ lệ tương tác thực tế.
          </p>
        </div>

        <div className="flex flex-col gap-24">
          {/* Case 1: Education */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="px-4 py-1 glass rounded-full text-xs font-bold text-blue-400">ISL EDUCATION</span>
                <h3 className="text-4xl font-display font-bold">🎯 EDUCATION (DU HỌC)</h3>
                <p className="text-gray-400">Ngành cạnh tranh cao, rào cản tâm lý lớn. Chiến lược của tôi là đánh trực tiếp vào nỗi lo thật thay vì giới thiệu chung chung.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 glass rounded-2xl">
                  <p className="text-2xl font-bold text-neon-cyan">2.1M</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">Views (Ads)</p>
                </div>
                <div className="p-4 glass rounded-2xl">
                  <p className="text-2xl font-bold text-neon-cyan">1.1M</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">Organic Views</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold flex items-center gap-2"><Zap size={20} className="text-neon-cyan" /> Why it works?</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li className="flex gap-2"><span>•</span> Nội dung giải quyết vấn đề ngay lập tức</li>
                  <li className="flex gap-2"><span>•</span> Giảm rào cản quyết định (Scholarship focus)</li>
                  <li className="flex gap-2"><span>•</span> Hook mạnh, giữ chân người xem ngay từ giây đầu</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
               <VideoCard 
                 title="Du học Trung Quốc bằng tiếng Anh" 
                 views="2.1M" 
                 platform="Tiktok" 
                 url="https://www.tiktok.com/@isleducation.dhth/video/7361025829490445575" 
               />
               <VideoCard 
                 title="Học bổng du học tại Tây An" 
                 views="1.1M" 
                 platform="Tiktok" 
                 url="https://www.tiktok.com/@isleducation.dhth/video/7508584443137756423" 
               />
            </div>
          </div>

          <div className="h-[1px] w-full bg-white/5" />

          {/* Case 2: Retail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
             <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                <VideoCard 
                  title="Xe đạp chỉ hơn 3 củ" 
                  views="244K" 
                  platform="Facebook" 
                  url="https://www.facebook.com/share/v/1E59R6pWiD/" 
                  desc="Nội dung trực diện, tập trung vào giá trị cốt lõi"
                />
                <VideoCard 
                  title="Tiền không thành vấn đề" 
                  views="115K" 
                  platform="Tiktok" 
                  url="https://www.tiktok.com/@xedapgiakho.tiktok/video/7628462494259989776" 
                />
             </div>

             <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
              <div className="space-y-4">
                <span className="px-4 py-1 glass rounded-full text-xs font-bold text-orange-400">RETAIL (BÁN LẺ)</span>
                <h3 className="text-4xl font-display font-bold">🛒 XE ĐẠP GIÁ KHO</h3>
                <p className="text-gray-400">Sản phẩm phổ thông, cạnh tranh giá cao. Chiến lược chia nội dung thành 3 nhóm: Bán hàng - Insight - Viral.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 glass rounded-2xl">
                  <p className="text-2xl font-bold text-neon-cyan">244K</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">Product Focus</p>
                </div>
                <div className="p-4 glass rounded-2xl">
                  <p className="text-2xl font-bold text-neon-cyan">115K</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">Viral Trends</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold flex items-center gap-2"><Zap size={20} className="text-neon-cyan" /> Strategy Logic</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li className="flex gap-2"><span>•</span> Phân loại rõ mục tiêu từng nội dung</li>
                  <li className="flex gap-2"><span>•</span> Đánh đúng hành vi mua sắm thực tế</li>
                  <li className="flex gap-2"><span>•</span> Không làm nội dung dư thừa, tập trung lợi ích</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- EXTRA ROLES: MC & EVENTS --- */}
      <section id="events" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon-cyan/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
             <h2 className="text-4xl md:text-6xl font-black font-display tracking-tighter">
              MC & <span className="text-neon-cyan">SỰ KIỆN</span>
             </h2>
             <div className="flex gap-4">
               <div className="flex items-center gap-2 px-6 py-2 glass rounded-full text-xs">
                 <Camera size={16} /> Production
               </div>
               <div className="flex items-center gap-2 px-6 py-2 glass rounded-full text-xs">
                 <Users size={16} /> MC/Host
               </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Workshop 1 */}
            <BentoCard className="p-0 overflow-hidden group">
               <div className="aspect-[4/3] relative">
                 <img src="https://sf-static.upanhlaylink.com/img/image_20260507b2294415a8efdc94b7393764699697f5.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Workshop Du học" />
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
               </div>
               <div className="p-6">
                 <h4 className="text-xl font-bold font-display mb-2">MC Workshop Du Học</h4>
                 <p className="text-sm text-gray-400">"Cầu nối tương lai" - Host sự kiện chia sẻ kinh nghiệm du học cho hàng trăm sinh viên.</p>
               </div>
            </BentoCard>

            {/* Workshop 2 */}
            <BentoCard className="p-0 overflow-hidden group">
               <div className="aspect-[4/3] relative">
                 <img src="https://sf-static.upanhlaylink.com/img/image_202605079a06d8aeea7029ed6bc68c7e8cedb3a8.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Workshop Di động Việt" />
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
               </div>
               <div className="p-6">
                 <h4 className="text-xl font-bold font-display mb-2">Workshop Di Động Việt</h4>
                 <p className="text-sm text-gray-400">Tổ chức và điều phối nội dung các buổi workshop công nghệ chuyên sâu.</p>
               </div>
            </BentoCard>

            {/* Event */}
            <BentoCard className="p-0 overflow-hidden group">
               <div className="aspect-[4/3] relative">
                 <img src="https://sf-static.upanhlaylink.com/img/image_20260507e96d78cbb55c1d59048e602e51e1dfb4.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="ISL Golden Day" />
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
               </div>
               <div className="p-6">
                 <h4 className="text-xl font-bold font-display mb-2">ISL Golden Day</h4>
                 <p className="text-sm text-gray-400">Tổ chức sự kiện cộng đồng quy mô lớn, quản lý vận hành từ concept đến thực thi.</p>
               </div>
            </BentoCard>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <BentoCard title="Booking KOLs" subtitle="Partnering with top creators" icon={Users}>
              <p className="text-gray-400 mt-4 text-sm">Với mạng lưới đối tác rộng lớn, tôi hỗ trợ doanh nghiệp tìm kiếm và booking KOLs/Influencers phù hợp nhất với chiến dịch content, tối ưu ngân sách và hiệu quả truyền thông.</p>
            </BentoCard>
            <BentoCard title="Full-stack Production" subtitle="One-man Army Output" icon={Video}>
              <p className="text-gray-400 mt-4 text-sm">Làm việc một mình nhưng output tương đương một team hoàn chỉnh. Hiểu rõ từng công đoạn từ kĩ thuật quay dựng đến tư duy chiến lược bán hàng.</p>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* --- CONTENT THINKING --- */}
      <section className="container mx-auto px-6 py-24">
        <div className="glass rounded-[3rem] p-12 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px]" />
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div className="space-y-6">
               <h2 className="text-4xl md:text-5xl font-black font-display tracking-tighter leading-[1.1]">
                 TƯ DUY <span className="text-neon-cyan underline decoration-white/20 underline-offset-8">CHIẾN LƯỢC</span> LÀ KIM CHỈ NAM.
               </h2>
               <p className="text-gray-400">Tôi không làm mọi content giống nhau. Sự khác biệt nằm ở việc hiểu rõ <span className="text-white font-bold">Mục tiêu</span>.</p>
               
               <div className="flex flex-col gap-4">
                 {[
                   { label: 'Content Kéo View', desc: 'Mở rộng phễu khách hàng, tăng nhận diện.' },
                   { label: 'Content Xây Niềm Tin', desc: 'Sâu sắc, giá trị, khẳng định vị thế thương hiệu.' },
                   { label: 'Content Tạo Chuyển Đổi', desc: 'Đánh thẳng vào hành vi mua hàng, tạo doanh thu.' },
                 ].map((item, i) => (
                   <div key={i} className="flex gap-4 items-start">
                     <div className="mt-1 w-2 h-2 bg-neon-cyan rounded-full shadow-[0_0_10px_rgba(20,213,255,1)]" />
                     <div>
                       <h4 className="font-bold text-lg">{item.label}</h4>
                       <p className="text-sm text-gray-500">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
             <div className="aspect-square glass rounded-3xl flex items-center justify-center p-8 bg-neon-cyan/5 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-neon-cyan/10 rounded-full blur-[60px]" />
                <div className="text-center space-y-4">
                  <TrendingUp size={80} className="mx-auto text-neon-cyan mb-4 opacity-50" />
                  <p className="text-2xl font-display font-bold italic">"Hiểu rõ khi nào dùng cái gì quan trọng hơn việc làm nhiều."</p>
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto glass rounded-[3rem] p-10 md:p-16 relative overflow-hidden border-neon-cyan/20">
          <div className="relative z-10 text-center space-y-8">
            <div className="inline-block p-4 glass rounded-2xl text-neon-cyan mb-4 animate-float">
               <Mail size={32} />
            </div>
            <h2 className="text-4xl md:text-7xl font-black font-display tracking-tighter leading-none">
              SẴN SÀNG GIẢI QUYẾT <br /> <span className="text-neon-cyan">BÀI TOÁN KINH DOANH?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Tôi không làm content để có view. Tôi dùng content để giải quyết bài toán của bạn. Hãy kết nối để bắt đầu.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
               <a href="mailto:duykhang220@gmail.com" className="flex items-center justify-center gap-3 px-8 py-4 glass rounded-2xl hover:bg-white/5 transition-all group">
                 <Mail size={20} className="text-neon-cyan" />
                 <span className="font-bold">duykhang220@gmail.com</span>
               </a>
               <a href="tel:0976031949" className="flex items-center justify-center gap-3 px-8 py-4 glass rounded-2xl hover:bg-white/5 transition-all group">
                 <Phone size={20} className="text-neon-cyan" />
                 <span className="font-bold">0976.031.949</span>
               </a>
            </div>

            <p className="pt-12 text-gray-600 text-xs uppercase tracking-widest font-bold">
              © 2026 Duy Khang Nguyen — All Rights Reserved
            </p>
          </div>
        </div>
      </section>

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a href="tel:0976031949" className="w-16 h-16 bg-neon-cyan text-black rounded-full flex items-center justify-center shadow-lg neon-shadow animate-bounce">
          <Phone size={24} />
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
