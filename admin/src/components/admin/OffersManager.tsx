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
import { Gift, Percent, Tag, Calendar, Sparkles } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function OffersManager() {
  const [festivals, setFestivals] = useState([
    {
      id: 1,
      name: 'Diwali Sale',
      discount: 30,
      startDate: '2024-11-01',
      endDate: '2024-11-08',
      active: true,
    },
    {
      id: 2,
      name: 'New Year Offer',
      discount: 35,
      startDate: '2024-12-25',
      endDate: '2025-01-02',
      active: false,
    },
  ]);

  const [coupons, setCoupons] = useState([
    {
      id: 1,
      code: 'WELCOME20',
      description: 'Welcome discount for new users',
      discountType: 'percentage',
      discountValue: 20,
      minPurchase: 500,
      usageLimit: 100,
      usageCount: 34,
      active: true,
    },
    {
      id: 2,
      code: 'SAVE500',
      description: 'Flat ₹500 off on orders above ₹2000',
      discountType: 'fixed',
      discountValue: 500,
      minPurchase: 2000,
      usageLimit: 50,
      usageCount: 12,
      active: true,
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Offers & Coupons</h2>
          <p className="text-muted-foreground">Manage discounts, festivals, and promotional codes</p>
        </div>
      </div>

      {/* Festival Offers */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Festival Offers</CardTitle>
            <CardDescription className="text-muted-foreground">Automatic seasonal discounts</CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Sparkles className="h-4 w-4 mr-2" />
                Add Festival
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Create Festival Offer</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Set up seasonal discount campaign
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Festival Name</Label>
                  <Input
                    placeholder="e.g., Diwali Sale"
                    className="bg-input-background border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Discount Percentage</Label>
                  <Input
                    type="number"
                    placeholder="30"
                    className="bg-input-background border-border text-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Start Date</Label>
                    <Input
                      type="date"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">End Date</Label>
                    <Input
                      type="date"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Create Festival Offer
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {festivals.map((festival) => (
              <div key={festival.id} className="p-4 bg-secondary/30 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{festival.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {festival.startDate} to {festival.endDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{festival.discount}%</div>
                      <div className="text-xs text-muted-foreground">Discount</div>
                    </div>
                    <Switch checked={festival.active} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Coupon Codes */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Coupon Codes</CardTitle>
            <CardDescription className="text-muted-foreground">Manage discount coupons</CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Tag className="h-4 w-4 mr-2" />
                Create Coupon
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Create Coupon Code</DialogTitle>
                <CardDescription className="text-muted-foreground">
                  Generate a new discount coupon
                </CardDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Coupon Code</Label>
                    <Input
                      placeholder="e.g., WELCOME20"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Discount Type</Label>
                    <Select defaultValue="percentage">
                      <SelectTrigger className="bg-input-background border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage</SelectItem>
                        <SelectItem value="fixed">Fixed Amount</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Description</Label>
                  <Textarea
                    placeholder="Describe the coupon offer..."
                    rows={2}
                    className="bg-input-background border-border text-foreground resize-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Discount Value</Label>
                    <Input
                      type="number"
                      placeholder="20"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Min Purchase (₹)</Label>
                    <Input
                      type="number"
                      placeholder="500"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Usage Limit</Label>
                    <Input
                      type="number"
                      placeholder="100"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Valid From</Label>
                    <Input
                      type="date"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Valid Until</Label>
                    <Input
                      type="date"
                      className="bg-input-background border-border text-foreground"
                    />
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Create Coupon
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {coupons.map((coupon) => (
              <div key={coupon.id} className="p-4 bg-secondary/30 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Tag className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-mono font-bold text-primary">{coupon.code}</h4>
                        <Badge variant={coupon.active ? 'default' : 'secondary'}>
                          {coupon.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{coupon.description}</p>
                    </div>
                  </div>
                  <Switch checked={coupon.active} />
                </div>
                
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="text-center p-3 bg-card rounded border border-border">
                    <div className="text-lg font-semibold text-foreground">
                      {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
                    </div>
                    <div className="text-xs text-muted-foreground">Discount</div>
                  </div>
                  <div className="text-center p-3 bg-card rounded border border-border">
                    <div className="text-lg font-semibold text-foreground">₹{coupon.minPurchase}</div>
                    <div className="text-xs text-muted-foreground">Min Purchase</div>
                  </div>
                  <div className="text-center p-3 bg-card rounded border border-border">
                    <div className="text-lg font-semibold text-foreground">{coupon.usageCount}</div>
                    <div className="text-xs text-muted-foreground">Used</div>
                  </div>
                  <div className="text-center p-3 bg-card rounded border border-border">
                    <div className="text-lg font-semibold text-foreground">{coupon.usageLimit - coupon.usageCount}</div>
                    <div className="text-xs text-muted-foreground">Remaining</div>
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
