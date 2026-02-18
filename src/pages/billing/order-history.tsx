import { Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const orders = [
  { id: '1', date: '2025-02-01', description: 'Team plan - February 2025', amount: 79, status: 'Paid' },
  { id: '2', date: '2025-01-01', description: 'Team plan - January 2025', amount: 79, status: 'Paid' },
];

export function OrderHistoryPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/billing" aria-label="Back to billing">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Order history</h1>
          <p className="text-muted-foreground">Transactions and invoice details.</p>
        </div>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <p className="text-sm text-muted-foreground">Download receipts and view invoice detail.</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 font-medium">Date</th>
                  <th className="text-left py-3 font-medium">Description</th>
                  <th className="text-left py-3 font-medium">Amount</th>
                  <th className="text-left py-3 font-medium">Status</th>
                  <th className="text-right py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border hover:bg-muted/30">
                    <td className="py-3">{order.date}</td>
                    <td className="py-3">{order.description}</td>
                    <td className="py-3">${order.amount}</td>
                    <td className="py-3">{order.status}</td>
                    <td className="py-3 text-right">
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Download className="h-4 w-4" />
                        Invoice
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
