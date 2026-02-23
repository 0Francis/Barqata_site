import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Wifi, Thermometer, ArrowRight, ChevronRight, Droplets, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroImage from '@/assets/hero-farm.jpg';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const features = [
  { icon: Sun, title: 'Solar-Powered', desc: 'Clean energy drives every sensor, pump, and cold storage unit — off-grid and reliable.' },
  { icon: Wifi, title: 'Smart Sensors', desc: 'Real-time soil, humidity, and pH monitoring with instant alerts to your phone.' },
  { icon: Thermometer, title: 'Cold Storage', desc: 'Solar-powered cold rooms preserve harvests and reduce post-harvest losses by up to 60%.' },
  { icon: BarChart3, title: 'Data Analytics', desc: 'Actionable insights and reports to optimize your farming decisions.' },
];

const steps = [
  { num: '01', title: 'Install Sensors', desc: 'We deploy smart sensors across your farm tailored to your crops and soil.' },
  { num: '02', title: 'Monitor in Real-Time', desc: 'Track soil moisture, humidity, pH, and more from your dashboard or phone.' },
  { num: '03', title: 'Get Smart Alerts', desc: 'Receive instant notifications when conditions need your attention.' },
  { num: '04', title: 'Store & Sell', desc: 'Preserve your harvest in solar-powered cold storage and sell at peak prices.' },
];

const stats = [
  { value: '500+', label: 'Farms Connected' },
  { value: '2,000+', label: 'Sensors Deployed' },
  { value: '50 tons', label: 'Storage Capacity' },
  { value: '40%', label: 'Yield Increase' },
];

const testimonials = [
  { name: 'Amina Wanjiku', loc: 'Nakuru', text: 'BARQATA sensors helped me reduce water waste by 35%. My tomato yield has never been better!' },
  { name: 'Joseph Ochieng', loc: 'Kiambu', text: 'The cold storage solution saved my mango harvest last season. No more losses to spoilage.' },
  { name: 'Grace Muthoni', loc: 'Meru', text: 'I can monitor all 8 acres from my phone. The pH alerts helped me fix soil issues early.' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Solar-powered farm in Kenya" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36">
          <motion.div className="max-w-2xl space-y-6" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground/90 backdrop-blur-sm">
              <Zap className="h-4 w-4" /> Solar-Powered Smart Farming
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold tracking-tight text-primary-foreground leading-tight">
              Grow Smarter,<br />Harvest More
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-primary-foreground/80 max-w-lg">
              BARQATA combines solar energy, smart sensors, and cold storage to help Kenyan farmers reduce waste and maximize yields.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link to="/dashboard">
                <Button variant="hero" size="lg">
                  Explore Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="hero-outline" size="lg">Learn More</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why BARQATA?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to modernize your farm with clean energy and smart technology.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full hover:shadow-lg transition-shadow border-border">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <f.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">How It Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From installation to harvest — a simple four-step process.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                <Card className="h-full border-border">
                  <CardContent className="p-6 space-y-3">
                    <span className="text-4xl font-extrabold text-primary/20">{s.num}</span>
                    <h3 className="font-semibold text-lg">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </CardContent>
                </Card>
                {i < 3 && <ChevronRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground/30" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(s => (
              <motion.div key={s.label} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                <div className="text-3xl md:text-4xl font-extrabold text-primary-foreground">{s.value}</div>
                <div className="text-sm text-primary-foreground/70 mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Farmers Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full border-border">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-1 text-accent">
                      {[...Array(5)].map((_, j) => <Droplets key={j} className="h-4 w-4 fill-current" />)}
                    </div>
                    <p className="text-sm text-muted-foreground italic">"{t.text}"</p>
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.loc}, Kenya</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to See It in Action?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Explore our interactive demo dashboard with real-time sensor simulations and cold storage monitoring.</p>
          <Link to="/dashboard">
            <Button size="lg">
              Open Dashboard Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
