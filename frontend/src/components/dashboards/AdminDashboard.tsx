import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Wifi, Snowflake, DollarSign, UserCheck, UserX, Mail, Eye, MessageSquare } from 'lucide-react';
import { mockFarmers, mockMessages } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [farmers, setFarmers] = useState(mockFarmers);
  const [messages, setMessages] = useState(mockMessages);

  const toggleFarmerStatus = (id: string) => {
    setFarmers(prev => prev.map(f => f.id === id ? { ...f, status: f.status === 'active' ? 'inactive' as const : 'active' as const } : f));
    toast({ title: 'Farmer status updated (simulated)' });
  };

  const toggleMessageRead = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: !m.read } : m));
  };

  const replyToMessage = (name: string) => {
    toast({ title: 'Reply simulated', description: `Would send reply to isackfardosa4@gmail.com (from ${name})` });
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Active Farmers', value: '487', change: '+12 this month', color: 'text-primary' },
          { icon: Wifi, label: 'Online Sensors', value: '1,842', change: '98.2% uptime', color: 'text-info' },
          { icon: Snowflake, label: 'Active Bookings', value: '156', change: '23 pending', color: 'text-info' },
          { icon: DollarSign, label: 'Monthly Revenue', value: 'KES 2.4M', change: '+18% vs last month', color: 'text-success' },
        ].map(s => (
          <Card key={s.label} className="border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <s.icon className={`h-5 w-5 ${s.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.change}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Farmer Management */}
      <Card className="border-border">
        <CardHeader><CardTitle className="text-lg">Farmer Management</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left py-3 px-2 font-medium">Name</th>
                  <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Location</th>
                  <th className="text-left py-3 px-2 font-medium hidden sm:table-cell">Farm Size</th>
                  <th className="text-left py-3 px-2 font-medium">Sensors</th>
                  <th className="text-left py-3 px-2 font-medium">Status</th>
                  <th className="text-right py-3 px-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {farmers.map(f => (
                  <tr key={f.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-2 font-medium">{f.name}</td>
                    <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">{f.location}</td>
                    <td className="py-3 px-2 text-muted-foreground hidden sm:table-cell">{f.farmSize}</td>
                    <td className="py-3 px-2">{f.sensors}</td>
                    <td className="py-3 px-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        f.status === 'active' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                      }`}>{f.status}</span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <div className="flex gap-1 justify-end">
                        <Button size="sm" variant="ghost" onClick={() => toast({ title: `Viewing ${f.name}'s profile (demo)` })}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => toggleFarmerStatus(f.id)}>
                          {f.status === 'active' ? <UserX className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Message Center */}
      <Card className="border-border">
        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><MessageSquare className="h-5 w-5" /> Message Center</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {messages.map(m => (
            <div key={m.id} className={`p-4 rounded-lg border border-border ${!m.read ? 'bg-primary/5' : ''}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {!m.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                    <span className="font-medium text-sm">{m.farmerName}</span>
                    <span className="text-xs text-muted-foreground">{m.timestamp}</span>
                  </div>
                  <p className="text-sm font-medium">{m.subject}</p>
                  <p className="text-sm text-muted-foreground mt-1">{m.message}</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button size="sm" variant="ghost" onClick={() => toggleMessageRead(m.id)}>
                    <Mail className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => replyToMessage(m.farmerName)}>
                    Reply
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
