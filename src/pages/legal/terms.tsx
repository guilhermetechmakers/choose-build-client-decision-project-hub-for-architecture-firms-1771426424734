import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">Terms of service</h1>
        <p className="text-muted-foreground">Last updated: February 2025</p>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Agreement</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            By using Choose & Build you agree to these terms. You must provide accurate information
            and use the service only for lawful purposes in line with your subscription.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <Button variant="secondary" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
