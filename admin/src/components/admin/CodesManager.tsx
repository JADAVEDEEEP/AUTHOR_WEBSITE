import { useEffect, useState } from 'react';
import { membership } from '../../utils/api';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';
import { Plus, Ticket, Copy, CheckCircle, XCircle } from 'lucide-react';
import { Badge } from '../ui/badge';

interface MembershipCode {
  code: string;
  duration: string;
  status: 'unused' | 'used';
  assignedTo: string | null;
  createdBy: string;
  createdAt: string;
  redeemedAt?: string;
}

export function CodesManager() {
  const [codesList, setCodesList] = useState<MembershipCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    duration: '30days',
    quantity: 1,
  });

  useEffect(() => {
    fetchCodes();
  }, []);

  const fetchCodes = async () => {
    try {
      const response = await membership.getAllCodes();
      setCodesList(response.codes || []);
    } catch (error) {
      console.error('Failed to fetch codes:', error);
      toast.error('Failed to load membership codes');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await membership.generateCodes(formData.duration, formData.quantity);
      toast.success(response.message);
      setDialogOpen(false);
      resetForm();
      fetchCodes();
    } catch (error: any) {
      console.error('Failed to generate codes:', error);
      toast.error(error.message || 'Failed to generate codes');
    }
  };

  const resetForm = () => {
    setFormData({
      duration: '30days',
      quantity: 1,
    });
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      resetForm();
    }
    setDialogOpen(open);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Code copied to clipboard');
  };

  const getDurationLabel = (duration: string) => {
    const labels: Record<string, string> = {
      '30days': '30 Days',
      '6months': '6 Months',
      '1year': '1 Year',
      'lifetime': 'Lifetime',
    };
    return labels[duration] || duration;
  };

  const unusedCodes = codesList.filter((c) => c.status === 'unused');
  const usedCodes = codesList.filter((c) => c.status === 'used');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading membership codes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Membership Codes</h1>
          <p className="text-muted-foreground mt-2">Generate and manage membership access codes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Generate Codes
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate Membership Codes</DialogTitle>
              <DialogDescription>
                Create unique membership codes that users can redeem to unlock premium content
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <Label htmlFor="duration">Membership Duration *</Label>
                <Select
                  value={formData.duration}
                  onValueChange={(value) => setFormData({ ...formData, duration: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30days">30 Days</SelectItem>
                    <SelectItem value="6months">6 Months</SelectItem>
                    <SelectItem value="1year">1 Year</SelectItem>
                    <SelectItem value="lifetime">Lifetime</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">
                  How long the membership will be active
                </p>
              </div>

              <div>
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  max="100"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })
                  }
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Number of codes to generate (max 100)
                </p>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  Generate {formData.quantity} Code{formData.quantity > 1 ? 's' : ''}
                </Button>
                <Button type="button" variant="outline" onClick={() => handleDialogClose(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Codes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{codesList.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Unused Codes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{unusedCodes.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Used Codes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-600">{usedCodes.length}</div>
          </CardContent>
        </Card>
      </div>

      {codesList.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Ticket className="h-12 w-12 text-muted-foreground mb-4" />
            <h3>No codes generated</h3>
            <p className="text-muted-foreground text-center mt-2">
              Generate membership codes to give access to premium content
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>All Membership Codes ({codesList.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Redeemed</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {codesList.map((code) => (
                  <TableRow key={code.code}>
                    <TableCell>
                      <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                        {code.code}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{getDurationLabel(code.duration)}</Badge>
                    </TableCell>
                    <TableCell>
                      {code.status === 'unused' ? (
                        <Badge variant="default" className="bg-green-600">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <XCircle className="mr-1 h-3 w-3" />
                          Used
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(code.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {code.redeemedAt ? (
                        new Date(code.redeemedAt).toLocaleDateString()
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(code.code)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Code Format Example */}
      <Card>
        <CardHeader>
          <CardTitle>About Membership Codes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4>Code Format</h4>
            <p className="text-sm text-muted-foreground mt-1">
              Codes are automatically generated in the format: <code className="px-1 py-0.5 bg-gray-100 rounded">AR-XXXXX-WORD</code>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Example: <code className="px-1 py-0.5 bg-gray-100 rounded">AR-9X72K-DREAM</code>
            </p>
          </div>
          <div>
            <h4>How It Works</h4>
            <ul className="text-sm text-muted-foreground mt-1 space-y-1 list-disc list-inside">
              <li>Generate codes with different durations (30 days, 6 months, 1 year, lifetime)</li>
              <li>Share codes with users via email or other channels</li>
              <li>Users redeem codes in their account to activate membership</li>
              <li>Once redeemed, codes cannot be used again</li>
              <li>Members gain access to premium stories and exclusive content</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}