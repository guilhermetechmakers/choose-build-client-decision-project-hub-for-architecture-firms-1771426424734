import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">About Choose & Build</h1>
        <p className="text-muted-foreground">Client decision and project hub for architecture firms.</p>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Vision</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Reduce scope creep and approval latency by providing a polished client portal and a
            single source-of-truth for decisions, while enabling firms to scale repeatable
            workflows and demonstrate clear audit trails.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardContent className="pt-6">
          <Button variant="secondary" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
