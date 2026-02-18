import { Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const kpiData = [
  { label: 'Pending approvals', value: 5, trend: 'up', sub: 'Across 3 projects' },
  { label: 'Avg. approval time', value: '2.3d', trend: 'down', sub: '↓ 18% vs last month' },
  { label: 'Decisions this month', value: 42, trend: 'up', sub: 'Approved' },
  { label: 'Overdue decisions', value: 2, trend: 'neutral', sub: 'Needs attention' },
];

const chartData = [
  { name: 'Week 1', approved: 8, pending: 4 },
  { name: 'Week 2', approved: 12, pending: 2 },
  { name: 'Week 3', approved: 10, pending: 5 },
  { name: 'Week 4', approved: 12, pending: 3 },
];

export function ReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports & analytics</h1>
          <p className="text-muted-foreground">Project health and KPI reporting.</p>
        </div>
        <Button variant="secondary" className="gap-2">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.label} className="border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-2xl font-bold">{kpi.value}</span>
              <p className="text-xs text-muted-foreground mt-1">{kpi.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Approval trends</CardTitle>
          <p className="text-sm text-muted-foreground">
            Approved vs pending by week. Standard and custom reports available; export to CSV/PDF.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgb(var(--card))',
                    border: '1px solid rgb(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="approved" fill="rgb(var(--success))" name="Approved" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="rgb(var(--warning))" name="Pending" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
