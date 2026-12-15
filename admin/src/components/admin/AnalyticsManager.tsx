import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, BookOpen, Eye, Download, Calendar } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function AnalyticsManager() {
  return <section className="space-y-3"><h1>Analytics</h1><p>Visitor statistics (page views, visitors, top pages, countries, devices) are collected on the public website by Vercel Web Analytics.</p><p><a className="underline" href="https://vercel.com/dashboard" target="_blank" rel="noopener noreferrer">Open the Vercel dashboard</a>, then choose the website project and the <strong>Analytics</strong> tab.</p></section>;
}

// Preserved visual design reference; not rendered by the admin dashboard.
export function AnalyticsDesignReference() {
  const [timeRange, setTimeRange] = useState('30days');
  const [analytics, setAnalytics] = useState({
    totalViews: 12543,
    totalReaders: 3421,
    premiumMembers: 234,
    conversionRate: 6.8,
    topStories: [
      { title: 'The Crimson Thread', views: 2341, engagement: 78 },
      { title: 'Echoes of Tomorrow', views: 1982, engagement: 72 },
      { title: 'The Last Alchemist', views: 1654, engagement: 81 },
      { title: 'Whispers in the Dark', views: 1432, engagement: 65 },
      { title: 'Beyond the Veil', views: 1221, engagement: 70 },
    ],
    viewsOverTime: [
      { date: 'Week 1', views: 1200, readers: 320 },
      { date: 'Week 2', views: 1450, readers: 380 },
      { date: 'Week 3', views: 1680, readers: 425 },
      { date: 'Week 4', views: 1890, readers: 490 },
    ],
    demographics: [
      { name: 'Fiction Lovers', value: 45, color: '#7a6a5d' },
      { name: 'Thriller Fans', value: 30, color: '#9d8b7c' },
      { name: 'Fantasy Readers', value: 15, color: '#c4b5a7' },
      { name: 'Mystery Enthusiasts', value: 10, color: '#6b8e7f' },
    ],
    revenueData: [
      { month: 'Jan', memberships: 4500, books: 2300, products: 1200 },
      { month: 'Feb', memberships: 5200, books: 2800, products: 1400 },
      { month: 'Mar', memberships: 6100, books: 3200, products: 1600 },
      { month: 'Apr', memberships: 7300, books: 3800, products: 1900 },
    ],
  });

  const exportData = () => {
    const csvContent = `Analytics Report - ${new Date().toLocaleDateString()}\n\n` +
      `Total Views,${analytics.totalViews}\n` +
      `Total Readers,${analytics.totalReaders}\n` +
      `Premium Members,${analytics.premiumMembers}\n` +
      `Conversion Rate,${analytics.conversionRate}%\n\n` +
      `Top Stories:\n` +
      analytics.topStories.map(s => `"${s.title}",${s.views},${s.engagement}%`).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Analytics & Insights</h2>
          <p className="text-muted-foreground">Track your content performance and reader engagement</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40 bg-card border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={exportData} variant="outline" className="border-border">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{analytics.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-primary">↗ 12.5%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Readers</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{analytics.totalReaders.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-primary">↗ 8.2%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Premium Members</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{analytics.premiumMembers}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-primary">↗ 15.3%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{analytics.conversionRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-primary">↗ 2.1%</span> from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views Over Time */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Views & Readers Over Time</CardTitle>
            <CardDescription className="text-muted-foreground">Track your audience growth</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.viewsOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d4cec5" />
                <XAxis dataKey="date" stroke="#6b6560" />
                <YAxis stroke="#6b6560" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #d4cec5' }}
                  labelStyle={{ color: '#2c2825' }}
                />
                <Legend />
                <Line type="monotone" dataKey="views" stroke="#7a6a5d" strokeWidth={2} />
                <Line type="monotone" dataKey="readers" stroke="#9d8b7c" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Reader Demographics */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Reader Demographics</CardTitle>
            <CardDescription className="text-muted-foreground">Understand your audience</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.demographics}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.demographics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #d4cec5' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Breakdown */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground">Revenue Breakdown</CardTitle>
            <CardDescription className="text-muted-foreground">Track income from different sources</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d4cec5" />
                <XAxis dataKey="month" stroke="#6b6560" />
                <YAxis stroke="#6b6560" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #d4cec5' }}
                  labelStyle={{ color: '#2c2825' }}
                />
                <Legend />
                <Bar dataKey="memberships" fill="#7a6a5d" />
                <Bar dataKey="books" fill="#9d8b7c" />
                <Bar dataKey="products" fill="#c4b5a7" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Stories */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Top Performing Stories</CardTitle>
          <CardDescription className="text-muted-foreground">Your most popular content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analytics.topStories.map((story, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{story.title}</h4>
                    <p className="text-sm text-muted-foreground">{story.views.toLocaleString()} views</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{story.engagement}% engagement</div>
                  <div className="h-2 w-24 bg-muted rounded-full mt-1">
                    <div 
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${story.engagement}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
