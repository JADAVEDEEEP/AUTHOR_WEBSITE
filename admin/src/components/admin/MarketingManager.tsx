import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { 
  Mail, Send, Users, Calendar, TrendingUp, 
  MessageSquare, Share2, Target, Zap, 
  Facebook, Twitter, Instagram, Linkedin,
  BookOpen, Gift, Megaphone
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function MarketingManager() {
  const [campaigns, setCampaigns] = useState([
    { 
      id: 1, 
      name: 'New Book Launch', 
      type: 'email', 
      status: 'active', 
      sent: 2341, 
      opened: 1654, 
      clicked: 423,
      scheduledFor: '2024-12-01'
    },
    { 
      id: 2, 
      name: 'Premium Membership Offer', 
      type: 'social', 
      status: 'scheduled', 
      sent: 0, 
      opened: 0, 
      clicked: 0,
      scheduledFor: '2024-12-05'
    },
  ]);

  const [newsletters, setNewsletters] = useState([
    { id: 1, email: 'reader1@example.com', subscribed: true, tags: ['fiction', 'premium'] },
    { id: 2, email: 'reader2@example.com', subscribed: true, tags: ['thriller'] },
  ]);

  const [newCampaign, setNewCampaign] = useState({
    name: '',
    type: 'email',
    subject: '',
    content: '',
    targetAudience: 'all',
    scheduledDate: '',
  });

  const createCampaign = () => {
    if (!newCampaign.name || !newCampaign.content) {
      toast.error('Please fill in all required fields');
      return;
    }

    const campaign = {
      id: campaigns.length + 1,
      ...newCampaign,
      status: newCampaign.scheduledDate ? 'scheduled' : 'draft',
      sent: 0,
      opened: 0,
      clicked: 0,
      scheduledFor: newCampaign.scheduledDate,
    };

    setCampaigns([...campaigns, campaign]);
    toast.success('Campaign created successfully!');
    setNewCampaign({ name: '', type: 'email', subject: '', content: '', targetAudience: 'all', scheduledDate: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Marketing & Campaigns</h2>
          <p className="text-muted-foreground">Grow your reach and engage with readers</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Megaphone className="h-4 w-4 mr-2" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">Create Marketing Campaign</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Reach your audience with targeted campaigns
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Campaign Name</Label>
                  <Input
                    placeholder="e.g., Summer Reading Sale"
                    value={newCampaign.name}
                    onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                    className="bg-input-background border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Campaign Type</Label>
                  <Select value={newCampaign.type} onValueChange={(v) => setNewCampaign({ ...newCampaign, type: v })}>
                    <SelectTrigger className="bg-input-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email Campaign</SelectItem>
                      <SelectItem value="social">Social Media</SelectItem>
                      <SelectItem value="sms">SMS/Text</SelectItem>
                      <SelectItem value="push">Push Notification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Subject Line</Label>
                <Input
                  placeholder="Catchy subject line..."
                  value={newCampaign.subject}
                  onChange={(e) => setNewCampaign({ ...newCampaign, subject: e.target.value })}
                  className="bg-input-background border-border text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Message Content</Label>
                <Textarea
                  placeholder="Write your campaign message..."
                  rows={6}
                  value={newCampaign.content}
                  onChange={(e) => setNewCampaign({ ...newCampaign, content: e.target.value })}
                  className="bg-input-background border-border text-foreground resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Target Audience</Label>
                  <Select value={newCampaign.targetAudience} onValueChange={(v) => setNewCampaign({ ...newCampaign, targetAudience: v })}>
                    <SelectTrigger className="bg-input-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subscribers</SelectItem>
                      <SelectItem value="premium">Premium Members</SelectItem>
                      <SelectItem value="free">Free Users</SelectItem>
                      <SelectItem value="engaged">Highly Engaged</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Schedule For</Label>
                  <Input
                    type="datetime-local"
                    value={newCampaign.scheduledDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, scheduledDate: e.target.value })}
                    className="bg-input-background border-border text-foreground"
                  />
                </div>
              </div>

              <Button onClick={createCampaign} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                <Send className="h-4 w-4 mr-2" />
                {newCampaign.scheduledDate ? 'Schedule Campaign' : 'Create Campaign'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Newsletter</h3>
                <p className="text-sm text-muted-foreground">2,341 subscribers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Share2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Social Media</h3>
                <p className="text-sm text-muted-foreground">5 platforms</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">SEO Tools</h3>
                <p className="text-sm text-muted-foreground">Optimize reach</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Gift className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Promotions</h3>
                <p className="text-sm text-muted-foreground">Create offers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Campaigns */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Active Campaigns</CardTitle>
          <CardDescription className="text-muted-foreground">Monitor your marketing campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="p-4 bg-secondary/30 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      {campaign.type === 'email' ? <Mail className="h-5 w-5 text-primary" /> :
                       campaign.type === 'social' ? <Share2 className="h-5 w-5 text-primary" /> :
                       <MessageSquare className="h-5 w-5 text-primary" />}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{campaign.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {campaign.status === 'scheduled' && `Scheduled for ${campaign.scheduledFor}`}
                        {campaign.status === 'active' && 'Currently running'}
                        {campaign.status === 'draft' && 'Draft'}
                      </p>
                    </div>
                  </div>
                  <Badge variant={campaign.status === 'active' ? 'default' : 'secondary'} className="capitalize">
                    {campaign.status}
                  </Badge>
                </div>
                
                {campaign.status === 'active' && (
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="text-center p-3 bg-card rounded border border-border">
                      <div className="text-2xl font-semibold text-foreground">{campaign.sent.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Sent</div>
                    </div>
                    <div className="text-center p-3 bg-card rounded border border-border">
                      <div className="text-2xl font-semibold text-foreground">{campaign.opened.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Opened ({((campaign.opened / campaign.sent) * 100).toFixed(1)}%)</div>
                    </div>
                    <div className="text-center p-3 bg-card rounded border border-border">
                      <div className="text-2xl font-semibold text-foreground">{campaign.clicked.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Clicked ({((campaign.clicked / campaign.sent) * 100).toFixed(1)}%)</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Social Media Integration */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Social Media Auto-Post</CardTitle>
          <CardDescription className="text-muted-foreground">
            Automatically share new stories and books to social media
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Facebook', icon: Facebook, connected: true, followers: '2.3K' },
              { name: 'Twitter', icon: Twitter, connected: true, followers: '1.8K' },
              { name: 'Instagram', icon: Instagram, connected: false, followers: '0' },
              { name: 'LinkedIn', icon: Linkedin, connected: true, followers: '890' },
            ].map((platform) => (
              <div key={platform.name} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <platform.icon className="h-6 w-6 text-primary" />
                  <div>
                    <h4 className="font-medium text-foreground">{platform.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {platform.connected ? `${platform.followers} followers` : 'Not connected'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={platform.connected} />
                  <span className="text-sm text-muted-foreground">
                    {platform.connected ? 'Auto-post' : 'Connect'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
