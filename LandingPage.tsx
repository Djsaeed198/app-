import React from "react";
import { motion } from "framer-motion";
import DiacoPayLogo from "./DiacoPayLogo";

// --- Helper UI Components ---
const Button: React.FC<{
  children: React.ReactNode;
  className?: string;
  variant?: 'outline';
  onClick?: () => void;
}> = ({ children, className = '', variant, onClick }) => {
  const baseClasses = "px-8 py-6 text-lg rounded-2xl transition-all duration-300";
  const variantClasses = variant === 'outline'
    ? "border-2 hover:bg-white hover:shadow-xl"
    : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl hover:shadow-blue-500/50 glow-effect";
  return <button onClick={onClick} className={`${baseClasses} ${variantClasses} ${className}`}>{children}</button>;
};

const Card: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`glass-card hover:shadow-2xl transition-all duration-300 border-none group ${className}`}>{children}</div>
);

const CardContent: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-6 text-center ${className}`}>{children}</div>
);


// --- Icon Components (Lucide Replacements) ---
const Icon: React.FC<{d: string; className?: string;}> = ({ d, className }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);

const ArrowLeft: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M19 12H5m7 7-7-7 7-7" />;
const Sparkles: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 3L9.9 7.8 5 9.9 9.9 12 12 16.8 14.1 12 19 9.9 14.1 7.8 12 3zM5 3v4M19 17v4M3 5h4M17 19h4" />;
const Globe: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />;
const Shield: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const Zap: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M13 2L3 14h9l-1 8 11-10h-9L13 2z" />;
const Gift: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M20 12v10H4V12M2 7h20v5H2zM12 22V7" />;
const Smartphone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M5 2h14a2 2 0 012 2v16a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2zM12 18h.01" />;
const Phone: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />;
const Gamepad2: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M6 11h4m-2-2v4m4-2h4m-2-2v4m5.24-4.74C18.32 8.84 16.41 8 14 8s-4.32.84-5.24 2.26C8.84 10.84 8 12.59 8 14s.84 3.16 2.26 4.74C10.84 19.16 12.59 20 14 20s3.16-.84 4.74-2.26C19.16 16.16 20 14.41 20 12s-.84-3.16-2.26-4.74z" />;
const Lock: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8zM7 11V7a5 5 0 0110 0v4" />;
const CreditCard: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M1 4h22v16H1zM1 10h22" />;
const Download: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />;
const ChevronDown: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M6 9l6 6 6-6" />;


const LandingPage: React.FC<{ onStart: () => void; }> = ({ onStart }) => {
  const services = [
    { icon: Globe, title: "خدمات چند ارزی", desc: "مدیریت دلار، یورو و تومان" },
    { icon: CreditCard, title: "کارت مسترکارد", desc: "کارت مجازی بین‌المللی" },
    { icon: Gift, title: "کارت‌های هدیه", desc: "Amazon، iTunes و بیشتر" },
    { icon: Smartphone, title: "eSIM", desc: "اینترنت در ۱۸۴ کشور" },
    { icon: Phone, title: "شماره مجازی", desc: "دریافت SMS و تماس" },
    { icon: Gamepad2, title: "کارت‌های بازی", desc: "Steam، PlayStation و..." },
    { icon: Lock, title: "VPN", desc: "اتصال امن به اینترنت" },
    { icon: Shield, title: "پیش‌پرداخت امن", desc: "تراکنش‌های محافظت‌شده" },
  ];

  const features = [
    { title: "کارمزد پایین‌تر", value: "تا 70% کمتر", icon: Zap },
    { title: "انتقال سریع", value: "در کمتر از 1 دقیقه", icon: Zap },
    { title: "پوشش جهانی", value: "۱۸۴ کشور", icon: Globe },
    { title: "همه در یک جا", value: "تمام خدمات", icon: Sparkles },
  ];

  const steps = [
    { num: "۱", title: "دانلود اپلیکیشن", desc: "دیاکو پی را دانلود و ثبت‌نام کنید" },
    { num: "۲", title: "افزایش اعتبار", desc: "با انجام مأموریت‌ها امتیاز کسب کنید" },
    { num: "۳", title: "خرید بین‌المللی", desc: "از خدمات بدون محدودیت استفاده کنید" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg mb-8">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">راهکار یکپارچه خدمات مالی دیجیتال</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6">
              <span className="gradient-text">دیاکو پی</span>
              <br />
              <span className="text-gray-800">همه چیز برای مالی جهانی</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              با دیاکو پی، پرداخت آسان، خرید کارت هدیه، دریافت eSIM و مدیریت کیف پول دیجیتال خود را تجربه کنید. همه در یک اپلیکیشن ساده، امن و در دسترس.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button onClick={onStart} className="inline-flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  شروع کنید
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              <Button variant="outline" className="inline-flex items-center gap-2">
                <Download className="w-5 h-5" />
                دانلود اپلیکیشن
              </Button>
            </div>
          </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-16"
            >
                <ChevronDown className="w-8 h-8 text-gray-400 mx-auto animate-bounce" />
            </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">خدمات دیاکو پی</h2>
            <p className="text-xl text-gray-600">همه چیز که برای تراکنش‌های بین‌المللی نیاز دارید</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:-translate-y-2">
                  <CardContent>
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 glow-effect">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-800">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
               <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mb-4 glow-effect">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-2 gradient-text">{feature.value}</h3>
                <p className="text-gray-600">{feature.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">شروع کار با دیاکو پی</h2>
            <p className="text-xl text-gray-600">فقط سه قدم تا دسترسی به خدمات جهانی</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <Card>
                  <CardContent className="p-8">
                    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-3xl font-bold text-white glow-effect">
                      {step.num}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-full transform translate-x-1/2 -translate-y-1/2">
                    <ArrowLeft className="w-8 h-8 text-blue-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
           <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="shadow-2xl overflow-hidden">
              <CardContent className="p-12 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10"></div>
                <div className="relative z-10 text-center">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                    آماده برای شروع هستید؟
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    همین حالا به دیاکو پی بپیوندید و از خدمات مالی دیجیتال بدون مرز بهره‌مند شوید
                  </p>
                  <Button onClick={onStart} className="px-12 py-6 text-xl inline-flex items-center gap-2">
                    <Sparkles className="w-6 h-6" />
                      همین الان شروع کنید
                    <ArrowLeft className="w-6 h-6" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
             <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center glow-effect">
                <DiacoPayLogo className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold">دیاکو پی</h3>
          </div>
          <p className="text-gray-400 mb-8">همه چیز که برای مالی جهانی نیاز دارید</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <button onClick={onStart} className="hover:text-white transition-colors">داشبورد</button>
            <button onClick={onStart} className="hover:text-white transition-colors">کارت‌های هدیه</button>
            <button onClick={onStart} className="hover:text-white transition-colors">eSIM</button>
            <button onClick={onStart} className="hover:text-white transition-colors">VPN</button>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-sm">© 2025 دیاکو پی. تمامی حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
