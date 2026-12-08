import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { admin } from '../../utils/api';
import { BookOpen, FileText, ShoppingBag, Ticket, Users, CheckCircle } from 'lucide-react';

interface Stats {
  totalBooks: number;
  totalStories: number;
  totalProducts: number;
  totalCodes: number;
  usedCodes: number;
  totalUsers: number;
  activeMembers: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await admin.getStats();
      setStats(response.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Books',
      value: stats?.totalBooks || 0,
      description: 'Published books',
      icon: BookOpen,
      color: 'text-primary',
    },
    {
      title: 'Total Stories',
      value: stats?.totalStories || 0,
      description: 'Blog posts & stories',
      icon: FileText,
      color: 'text-primary',
    },
    {
      title: 'Shop Products',
      value: stats?.totalProducts || 0,
      description: 'Items in store',
      icon: ShoppingBag,
      color: 'text-primary',
    },
    {
      title: 'Membership Codes',
      value: `${stats?.usedCodes || 0}/${stats?.totalCodes || 0}`,
      description: 'Used / Total',
      icon: Ticket,
      color: 'text-primary',
    },
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      description: 'Registered accounts',
      icon: Users,
      color: 'text-primary',
    },
    {
      title: 'Active Members',
      value: stats?.activeMembers || 0,
      description: 'Current subscribers',
      icon: CheckCircle,
      color: 'text-primary',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1>Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome to the admin panel for Anubhav Raval – The Alchemist of Stories
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card) => (
          <Card key={card.title} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">{card.title}</CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-border rounded-lg hover:bg-secondary cursor-pointer transition-colors">
            <h3 className="font-medium text-foreground">Add New Book</h3>
            <p className="text-sm text-muted-foreground">Publish a new book to your library</p>
          </div>
          <div className="p-4 border border-border rounded-lg hover:bg-secondary cursor-pointer transition-colors">
            <h3 className="font-medium text-foreground">Create Story</h3>
            <p className="text-sm text-muted-foreground">Write a new blog post or story</p>
          </div>
          <div className="p-4 border border-border rounded-lg hover:bg-secondary cursor-pointer transition-colors">
            <h3 className="font-medium text-foreground">Generate Codes</h3>
            <p className="text-sm text-muted-foreground">Create new membership codes</p>
          </div>
          <div className="p-4 border border-border rounded-lg hover:bg-secondary cursor-pointer transition-colors">
            <h3 className="font-medium text-foreground">Add Product</h3>
            <p className="text-sm text-muted-foreground">List a new item in your shop</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}