import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Search, TrendingUp, ExternalLink, AlertCircle, 
  CheckCircle, Target, Zap, Globe, FileText
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function SEOManager() {
  const [seoScore, setSeoScore] = useState(78);
  const [keywords, setKeywords] = useState([
    { keyword: 'fiction stories', volume: 12000, difficulty: 45, rank: 8 },
    { keyword: 'mystery novels', volume: 8500, difficulty: 52, rank: 12 },
    { keyword: 'thriller books', volume: 15000, difficulty: 68, rank: 15 },
    { keyword: 'short stories online', volume: 6700, difficulty: 38, rank: 5 },
  ]);

  const [seoChecklist] = useState([
    { task: 'Meta titles optimized', completed: true },
    { task: 'Meta descriptions added', completed: true },
    { task: 'Alt text for images', completed: false },
    { task: 'Mobile responsive', completed: true },
    { task: 'Fast loading speed', completed: true },
    { task: 'SSL certificate', completed: true },
    { task: 'Sitemap submitted', completed: false },
    { task: 'Schema markup added', completed: false },
  ]);

  const completedTasks = seoChecklist.filter(item => item.completed).length;
  const totalTasks = seoChecklist.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">SEO Optimization</h2>
          <p className="text-muted-foreground">Improve your search engine visibility</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Search className="h-4 w-4 mr-2" />
          Run SEO Audit
        </Button>
      </div>

      {/* SEO Score */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border md:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground">Overall SEO Score</CardTitle>
            <CardDescription className="text-muted-foreground">Your website's search optimization health</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e8e5e0"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#7a6a5d"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - seoScore / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-foreground">{seoScore}</span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Content Quality</span>
                    <span className="text-sm font-medium text-foreground">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Technical SEO</span>
                    <span className="text-sm font-medium text-foreground">72%</span>
                  </div>
                  <Progress value={72} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Backlinks</span>
                    <span className="text-sm font-medium text-foreground">76%</span>
                  </div>
                  <Progress value={76} className="h-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">SEO Checklist</CardTitle>
            <CardDescription className="text-muted-foreground">
              {completedTasks} of {totalTasks} completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {seoChecklist.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  {item.completed ? (
                    <CheckCircle className="h-4 w-4 text-primary" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span className={`text-sm ${item.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {item.task}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Keyword Performance */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Keyword Performance</CardTitle>
          <CardDescription className="text-muted-foreground">Track your keyword rankings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {keywords.map((kw, index) => (
              <div key={index} className="p-4 bg-secondary/30 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-primary" />
                    <div>
                      <h4 className="font-medium text-foreground">{kw.keyword}</h4>
                      <p className="text-sm text-muted-foreground">
                        {kw.volume.toLocaleString()} searches/month
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Rank</div>
                      <div className="text-xl font-bold text-foreground">#{kw.rank}</div>
                    </div>
                    <Badge 
                      variant={kw.difficulty < 40 ? 'default' : kw.difficulty < 60 ? 'secondary' : 'destructive'}
                      className="capitalize"
                    >
                      {kw.difficulty < 40 ? 'Easy' : kw.difficulty < 60 ? 'Medium' : 'Hard'}
                    </Badge>
                  </div>
                </div>
                <Progress value={(100 - kw.difficulty)} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Page Optimization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Meta Tags Optimizer</CardTitle>
            <CardDescription className="text-muted-foreground">Optimize for search engines</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-foreground">Page Title</Label>
              <Input 
                placeholder="Anubhav Raval - Stories, Books & More"
                className="bg-input-background border-border text-foreground"
              />
              <p className="text-xs text-muted-foreground">
                45 characters (Optimal: 50-60 characters)
              </p>
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Meta Description</Label>
              <Textarea 
                placeholder="Discover captivating stories, novels, and books by Anubhav Raval..."
                rows={3}
                className="bg-input-background border-border text-foreground resize-none"
              />
              <p className="text-xs text-muted-foreground">
                82 characters (Optimal: 150-160 characters)
              </p>
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Focus Keywords</Label>
              <Input 
                placeholder="fiction, stories, novels, thriller"
                className="bg-input-background border-border text-foreground"
              />
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Zap className="h-4 w-4 mr-2" />
              Apply Changes
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Quick SEO Actions</CardTitle>
            <CardDescription className="text-muted-foreground">Boost your visibility</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start border-border">
              <Globe className="h-4 w-4 mr-2" />
              Submit to Google Search Console
            </Button>
            <Button variant="outline" className="w-full justify-start border-border">
              <FileText className="h-4 w-4 mr-2" />
              Generate XML Sitemap
            </Button>
            <Button variant="outline" className="w-full justify-start border-border">
              <ExternalLink className="h-4 w-4 mr-2" />
              Check Backlinks
            </Button>
            <Button variant="outline" className="w-full justify-start border-border">
              <TrendingUp className="h-4 w-4 mr-2" />
              Analyze Competitors
            </Button>
            <Button variant="outline" className="w-full justify-start border-border">
              <Search className="h-4 w-4 mr-2" />
              Keyword Research Tool
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
