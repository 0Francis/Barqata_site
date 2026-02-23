import { motion } from 'framer-motion';
import { Target, Eye, Users, TrendingUp, Handshake } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { teamMembers } from '@/lib/mock-data';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const impactStats = [
  { value: '30%', label: 'Average water savings' },
  { value: '40%', label: 'Yield increase' },
  { value: '60%', label: 'Post-harvest loss reduction' },
  { value: '500+', label: 'Farming families impacted' },
];

const partners = ['Kenya AgriTech Foundation', 'Solar Kenya Initiative', 'East Africa Farmers Union', 'GreenTech Labs', 'UN FAO Kenya'];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 hero-gradient text-center">
        <div className="container mx-auto px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            About BARQATA
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            We're on a mission to empower Kenyan farmers with solar-powered smart farming technology.
          </motion.p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <Card className="h-full border-border">
                <CardContent className="p-8 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Our Mission</h2>
                  <p className="text-muted-foreground">To make precision agriculture accessible and affordable for smallholder farmers in Kenya through solar-powered IoT solutions, reducing post-harvest losses and increasing income sustainability.</p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }}>
              <Card className="h-full border-border">
                <CardContent className="p-8 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Our Vision</h2>
                  <p className="text-muted-foreground">A future where every farmer in East Africa has access to smart, sustainable farming tools — powered by the sun, driven by data, and designed for impact.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            BARQATA was born from a simple observation: Kenyan farmers lose up to 40% of their harvest due to lack of cold storage and real-time crop monitoring. Founded in 2024, we set out to bridge the gap between modern agricultural technology and the smallholder farmers who need it most.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            By combining affordable solar energy with smart IoT sensors, we created a platform that gives farmers the power to monitor their crops, store their harvest, and make data-driven decisions — all from their mobile phones. Today, BARQATA serves over 500 farming families across Kenya.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {teamMembers.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="text-center border-border">
                  <CardContent className="p-6 space-y-3">
                    <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold">{m.name}</h3>
                    <p className="text-sm text-primary font-medium">{m.role}</p>
                    <p className="text-sm text-muted-foreground">{m.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary-foreground mb-10">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {impactStats.map(s => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-extrabold text-primary-foreground flex items-center justify-center gap-2">
                  <TrendingUp className="h-6 w-6" /> {s.value}
                </div>
                <div className="text-sm text-primary-foreground/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Partners</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map(p => (
              <div key={p} className="flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-4">
                <Handshake className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
