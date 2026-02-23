import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { blogPosts } from '@/lib/mock-data';

const categories = ['All', 'Technology', 'Innovation', 'Sustainability', 'Education'];

export default function Blog() {
  return (
    <div>
      <section className="py-20 hero-gradient text-center">
        <div className="container mx-auto px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            Blog
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-primary-foreground/80">
            Insights on smart farming, solar energy, and agriculture in Kenya.
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              <div>
                <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Search</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search posts..." className="pl-9" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Categories</h3>
                <div className="space-y-1">
                  {categories.map(c => (
                    <button key={c} className="block w-full text-left px-3 py-2 text-sm rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Posts */}
            <div className="lg:col-span-3 space-y-6">
              {/* Coming soon */}
              <Card className="border-dashed border-2 border-border">
                <CardContent className="p-12 text-center space-y-3">
                  <div className="text-4xl">📝</div>
                  <h3 className="text-lg font-semibold">More Posts Coming Soon</h3>
                  <p className="text-sm text-muted-foreground">We're working on more content about smart farming and sustainability in Kenya.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
