
import React from 'react';
import { User } from '@/api/entities';
import { createPageUrl } from '@/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export default function SignIn() {
  const [checking, setChecking] = React.useState(true);

  React.useEffect(() => {
    const run = async () => {
      // Skip network calls in preview mode
      const params = new URLSearchParams(window.location.search);
      if (params.has('hide_badge')) {
        setChecking(false);
        return;
      }
      try {
        // If already logged in, send to a role-based authenticated page
        const me = await User.me();
        const role = me?.user_role;

        // Admin: go straight to admin
        if (role === 'admin') {
          window.location.href = createPageUrl('AdminUsers');
          return;
        }

        // First login / onboarding not complete -> RoleSelection
        if (!me?.onboarding_complete) {
          window.location.href = createPageUrl('RoleSelection');
          return;
        }

        // Otherwise route by role
        if (role === 'pharmacy_staff') {
          window.location.href = createPageUrl('PharmacyInterface');
        } else if (role === 'prescriber' || role === 'prescriber_staff') {
          window.location.href = createPageUrl('PrescriberTool');
        } else {
          window.location.href = createPageUrl('PrescriberTool');
        }
        return;
      } catch {
        // not authenticated yet, show Sign in button
      } finally {
        setChecking(false);
      }
    };
    run();
  }, []);

  const handleSignIn = async () => {
    // Detect ToDesktop environment
    const isDesktop = !!window?.todesktop || navigator.userAgent.includes('ToDesktop');

    // Deep-link for desktop, web URL fallback for browser usage
    const redirectUri = isDesktop
      ? 'realtimerx://auth/callback'
      : window.location.origin + createPageUrl('Home');

    console.log('Initiating login with redirectUrl:', redirectUri);
    await User.loginWithRedirect(redirectUri);
  };

  if (checking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome to RealTimeRx</CardTitle>
          <CardDescription>Secure sign-in.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button onClick={handleSignIn} className="w-full">
            Sign in
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
