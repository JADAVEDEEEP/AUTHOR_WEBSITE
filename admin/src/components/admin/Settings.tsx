import {AuthorProfile} from "./AuthorProfile";
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { User, Mail, Shield, Calendar, Ticket } from 'lucide-react';

export function Settings() {
  const { user } = useAuth();

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const isMembershipActive = () => {
    if (!user?.membershipActive || !user?.membershipExpiry) return false;
    return new Date(user.membershipExpiry) > new Date();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground mt-2">View your account information</p>
      </div>

      <Card><CardContent className="pt-6"><AuthorProfile/></CardContent></Card>
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Your profile and account details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                <User className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Name</div>
                <div className="mt-1">{user?.name || 'Not set'}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Mail className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Email</div>
                <div className="mt-1">{user?.email || 'Not set'}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Role</div>
                <div className="mt-1">
                  <Badge variant={user?.role === 'admin' ? 'default' : 'secondary'}>
                    {user?.role || 'user'}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Member Since</div>
                <div className="mt-1">{formatDate(user?.createdAt)}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Membership Status</CardTitle>
          <CardDescription>Your membership details and access level</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Status</div>
              <div className="mt-1">
                <Badge variant={isMembershipActive() ? 'default' : 'secondary'}>
                  {isMembershipActive() ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
            {user?.membershipExpiry && (
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Expires</div>
                <div className="mt-1">{formatDate(user.membershipExpiry)}</div>
              </div>
            )}
          </div>

          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
              <Ticket className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Codes Redeemed</div>
              <div className="mt-1">
                {user?.redeemedCodes?.length || 0} code{user?.redeemedCodes?.length !== 1 ? 's' : ''}
              </div>
              {user?.redeemedCodes && user.redeemedCodes.length > 0 && (
                <div className="mt-2 space-y-1">
                  {user.redeemedCodes.map((code: string, idx: number) => (
                    <code key={idx} className="block text-xs bg-gray-100 px-2 py-1 rounded">
                      {code}
                    </code>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Admin Privileges</CardTitle>
          <CardDescription>Features available to administrators</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-600"></div>
              Full access to all books, stories, and products
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-600"></div>
              Create and edit content
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-600"></div>
              Generate and manage membership codes
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-600"></div>
              View and manage all users
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-600"></div>
              Access to analytics and dashboard stats
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
