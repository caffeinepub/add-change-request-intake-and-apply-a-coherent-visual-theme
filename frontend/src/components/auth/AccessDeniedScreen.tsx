import { LoginButton } from './LoginButton';
import { Section } from '../layout/Section';
import { ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function AccessDeniedScreen() {
  return (
    <Section size="lg">
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <ShieldAlert className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl">Authentication Required</CardTitle>
              <CardDescription>
                Please log in to access the change request system. You'll need to authenticate with Internet Identity to continue.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex justify-center">
            <LoginButton />
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
