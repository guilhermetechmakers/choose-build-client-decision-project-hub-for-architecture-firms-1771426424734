import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">Cookie policy</h1>
        <p className="text-muted-foreground">Last updated: February 2025</p>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Use of cookies</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            We use essential cookies for authentication and preferences, and analytics cookies to
            improve the product. You can manage consent in your browser or account settings.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardContent>
          <Button variant="secondary" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
