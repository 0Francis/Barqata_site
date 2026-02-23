import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Snowflake, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const tiers = [
  { value: 'pilot', label: 'Pilot — KES 3/kg/day', rate: 3 },
  { value: 'growth', label: 'Growth — KES 2.5/kg/day', rate: 2.5 },
  { value: 'anchor', label: 'Anchor — KES 2/kg/day', rate: 2 },
];

const products = ['Vegetables', 'Fruits', 'Dairy', 'Meat', 'Fish'];

export default function ColdStorageBooking() {
  const { toast } = useToast();
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({ product: '', quantity: '', tier: '', startDate: '', endDate: '' });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.product || !form.quantity || !form.tier || !form.startDate || !form.endDate) {
      toast({ title: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    setBooked(true);
    toast({ title: 'Booking confirmed!', description: 'Demo booking has been created.' });
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Snowflake className="h-5 w-5 text-info" /> Cold Storage Booking
          <span className="text-xs bg-info/10 text-info px-2 py-0.5 rounded-full ml-2">Demo</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {booked ? (
          <div className="flex flex-col items-center py-8 space-y-3">
            <CheckCircle className="h-12 w-12 text-primary" />
            <h3 className="font-semibold text-lg">Booking Confirmed!</h3>
            <p className="text-sm text-muted-foreground">Your demo booking for {form.quantity}kg of {form.product} has been created.</p>
            <Button variant="outline" onClick={() => { setBooked(false); setForm({ product: '', quantity: '', tier: '', startDate: '', endDate: '' }); }}>
              Book Another
            </Button>
          </div>
        ) : (
          <form onSubmit={handleBook} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Product Type</label>
              <Select value={form.product} onValueChange={v => setForm({ ...form, product: v })}>
                <SelectTrigger><SelectValue placeholder="Select product" /></SelectTrigger>
                <SelectContent>
                  {products.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Quantity (kg)</label>
              <Input type="number" min={1} max={10000} value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} placeholder="e.g. 200" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Pricing Tier</label>
              <Select value={form.tier} onValueChange={v => setForm({ ...form, tier: v })}>
                <SelectTrigger><SelectValue placeholder="Select tier" /></SelectTrigger>
                <SelectContent>
                  {tiers.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Start Date</label>
              <Input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">End Date</label>
              <Input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
            </div>
            <div className="flex items-end">
              <Button type="submit" className="w-full">Book Storage</Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
