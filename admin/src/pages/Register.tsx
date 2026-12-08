import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { toast } from 'sonner@2.0.3';
import { Info, Sparkles } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [accountExists, setAccountExists] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await register(email, password, name);
      toast.success('Account created successfully');
      navigate('/admin');
    } catch (err: any) {
      console.error('Registration error:', err);
      
      // Handle specific error cases
      if (err.message?.includes('already been registered') || err.message?.includes('email_exists') || err.message?.includes('email address has already')) {
        // Set flag to show the redirect screen
        setAccountExists(true);
        toast.error('This email is already registered!', {
          duration: 3000
        });
        setLoading(false);
        return; // Exit early - don't set error
      } else {
        setError(err.message || 'Registration failed');
        toast.error(err.message || 'Registration failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 p-4">
      <div className="w-full max-w-md space-y-4">
        {/* If account exists, show big redirect message */}
        {accountExists ? (
          <Card className="border-4 border-green-500">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="text-6xl">✅</div>
                <h2 className="text-2xl font-bold text-green-600">Account Already Exists!</h2>
                <p className="text-gray-600">
                  You've already registered. Please use the login page.
                </p>
                <Button 
                  onClick={() => navigate('/login')} 
                  className="w-full bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  Go to Login Page
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Welcome Banner */}
            <Alert className="bg-gradient-to-r from-purple-600 to-blue-600 border-0 text-white">
              <Sparkles className="h-5 w-5" />
              <AlertDescription className="ml-2">
                <strong className="block">Welcome to Your Admin System!</strong>
                <span className="text-purple-100">Create your first account to get started</span>
              </AlertDescription>
            </Alert>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Create Account</CardTitle>
                <CardDescription>Anubhav Raval – The Alchemist of Stories</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Alert className="bg-blue-50 border-blue-200">
                    <Info className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-900 text-sm">
                      <strong>Setup Steps:</strong>
                      <ol className="mt-1 ml-4 list-decimal space-y-1">
                        <li>Create your account here</li>
                        <li>Promote to admin in Supabase (see Guidelines.md)</li>
                        <li>Start managing your content!</li>
                      </ol>
                    </AlertDescription>
                  </Alert>

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      disabled={loading}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Creating account...' : 'Create Account'}
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary hover:underline">
                      Sign in here
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}