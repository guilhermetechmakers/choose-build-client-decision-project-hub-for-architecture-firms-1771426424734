import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">Privacy policy</h1>
        <p className="text-muted-foreground">Last updated: February 2025</p>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Information we collect</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            We collect information you provide directly (account, profile, project and decision data),
            usage data, and device information to operate the service, improve it, and comply with
            legal obligations.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>How we use your information</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Your data is used to provide and improve Choose & Build, send transactional and
            product-related communications, enforce terms, and for analytics with your consent.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            For privacy requests or questions, contact us at privacy@chooseandbuild.example.
          </p>
          <Button variant="secondary" className="mt-4" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
