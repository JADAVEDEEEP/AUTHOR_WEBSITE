import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';
import { Users as UsersIcon, CheckCircle, XCircle, Settings } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { users } from '../../utils/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  membershipActive: boolean;
  membershipExpiry: string | null;
  redeemedCodes: string[];
  createdAt: string;
}

export function MembersManager() {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [membershipAction, setMembershipAction] = useState({
    active: true,
    duration: '1year',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await users.getAll();
      setUsersList(response.users || []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleMembershipUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedUser) return;

    try {
      await users.updateMembership(
        selectedUser.id,
        membershipAction.active,
        membershipAction.duration
      );
      toast.success(
        `Membership ${membershipAction.active ? 'activated' : 'deactivated'} successfully`
      );
      setDialogOpen(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (error: any) {
      console.error('Failed to update membership:', error);
      toast.error(error.message || 'Failed to update membership');
    }
  };

  const openMembershipDialog = (user: User, activate: boolean) => {
    setSelectedUser(user);
    setMembershipAction({
      active: activate,
      duration: '1year',
    });
    setDialogOpen(true);
  };

  const isMembershipActive = (user: User) => {
    if (!user.membershipActive || !user.membershipExpiry) return false;
    return new Date(user.membershipExpiry) > new Date();
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  const activeMembers = usersList.filter(isMembershipActive);
  const totalUsers = usersList.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading members...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Members Management</h1>
          <p className="text-muted-foreground mt-2">View and manage user accounts</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalUsers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Active Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{activeMembers.length}</div>
          </CardContent>
        </Card>
      </div>

      {usersList.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <UsersIcon className="h-12 w-12 text-muted-foreground mb-4" />
            <h3>No users yet</h3>
            <p className="text-muted-foreground text-center mt-2">
              Users will appear here when they register
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>All Users ({totalUsers})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Membership Status</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Codes Redeemed</TableHead>
                  <TableHead>Registered</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usersList.map((user) => {
                  const isActive = isMembershipActive(user);
                  return (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div>{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {isActive ? (
                          <Badge variant="default" className="bg-green-600">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            <XCircle className="mr-1 h-3 w-3" />
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{formatDate(user.membershipExpiry)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.redeemedCodes?.length || 0}</Badge>
                      </TableCell>
                      <TableCell>{formatDate(user.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        {isActive ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openMembershipDialog(user, false)}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Deactivate
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openMembershipDialog(user, true)}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Activate
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Membership Management Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {membershipAction.active ? 'Activate' : 'Deactivate'} Membership
            </DialogTitle>
            <DialogDescription>
              {membershipAction.active ? 'Activate' : 'Deactivate'} membership for the selected user.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleMembershipUpdate} className="space-y-4">
            {selectedUser && (
              <div className="p-4 bg-gray-50 rounded">
                <div className="text-sm">
                  <div>{selectedUser.name}</div>
                  <div className="text-muted-foreground">{selectedUser.email}</div>
                </div>
              </div>
            )}

            {membershipAction.active && (
              <div>
                <Label htmlFor="duration">Membership Duration</Label>
                <Select
                  value={membershipAction.duration}
                  onValueChange={(value) =>
                    setMembershipAction({ ...membershipAction, duration: value })
                  }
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
              </div>
            )}

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                {membershipAction.active ? 'Activate Membership' : 'Deactivate Membership'}
              </Button>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}