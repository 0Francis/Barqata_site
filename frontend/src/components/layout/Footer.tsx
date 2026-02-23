import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Leaf className="h-4 w-4 text-primary-foreground" />
              </div>
              BARQATA
            </div>
            <p className="text-sm text-muted-foreground">Solar-powered smart farming for a sustainable Kenya.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Quick Links</h4>
            <div className="space-y-2">
              {[{ to: '/', l: 'Home' }, { to: '/about', l: 'About Us' }, { to: '/blog', l: 'Blog' }, { to: '/contact', l: 'Contact' }].map(link => (
                <Link key={link.to} to={link.to} className="block text-sm text-muted-foreground hover:text-primary transition-colors">{link.l}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Platform</h4>
            <div className="space-y-2">
              {[{ to: '/dashboard', l: 'Dashboard Demo' }, { to: '/dashboard/cold-storage', l: 'Cold Storage' }, { to: '/dashboard/reports', l: 'Reports' }].map(link => (
                <Link key={link.to} to={link.to} className="block text-sm text-muted-foreground hover:text-primary transition-colors">{link.l}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Contact</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> isackfardosa4@gmail.com</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +254 700 000 000</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Nairobi, Kenya</div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} BARQATA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
