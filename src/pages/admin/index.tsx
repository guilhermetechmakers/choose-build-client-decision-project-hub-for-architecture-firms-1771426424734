import { Link } from 'react-router-dom';
import { Users, LayoutTemplate, CreditCard, BarChart3, Shield, FileCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const sections = [
  { to: '/admin/users', title: 'User management', description: 'Invite users, roles, bulk actions', icon: Users },
  { to: '/admin/templates', title: 'Templates', description: 'Firm-wide templates', icon: LayoutTemplate },
  { to: '/billing', title: 'Billing', description: 'Plan and invoices', icon: CreditCard },
  { to: '/dashboard/reports', title: 'Usage metrics', description: 'Adoption KPIs', icon: BarChart3 },
  { title: 'Security settings', description: '2FA, SAML, policies', icon: Shield },
  { title: 'Audit logs', description: 'Critical actions', icon: FileCheck },
];

export function AdminDashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Admin dashboard</h1>
        <p className="text-muted-foreground">Firm-level admin controls.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Card
              key={section.title}
              className="border-border transition-shadow hover:shadow-card-hover"
            >
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">{section.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </CardHeader>
              <CardContent>
                {'to' in section && section.to ? (
                  <Button variant="outline" size="sm" asChild>
                    <Link to={section.to}>Open</Link>
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" disabled>Coming soon</Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
