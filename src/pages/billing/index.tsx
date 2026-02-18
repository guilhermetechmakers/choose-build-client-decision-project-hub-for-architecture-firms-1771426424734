import { Link } from 'react-router-dom';
import { CreditCard, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const plans = [
  { id: 'starter', name: 'Starter', price: 29, seats: 5, projects: 3 },
  { id: 'team', name: 'Team', price: 79, seats: 15, projects: 10, popular: true },
  { id: 'enterprise', name: 'Enterprise', price: null, seats: 'Unlimited', projects: 'Unlimited' },
];

export function BillingPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-muted-foreground">Subscription and payment management.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              'border-border relative',
              plan.popular && 'ring-2 ring-primary'
            )}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs text-primary-foreground">
                Popular
              </div>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {plan.price != null ? `$${plan.price}/mo` : 'Custom'}
              </p>
              <p className="text-sm text-muted-foreground">
                {plan.seats} seats · {plan.projects} projects
              </p>
              <Button
                variant={plan.popular ? 'primary' : 'secondary'}
                className="mt-4 w-full"
              >
                {plan.id === 'enterprise' ? 'Contact sales' : 'Select plan'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment method
          </CardTitle>
          <CardDescription>Manage payment form and billing contact.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline">Update payment method</Button>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Invoice history
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button variant="secondary" asChild>
            <Link to="/billing/orders">View order history</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
