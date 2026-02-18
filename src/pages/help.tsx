import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, HelpCircle, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const faqs = [
  { q: 'How do I publish a decision?', a: 'Create a decision from the Decision Log, add options and cost deltas, set audience, then click Publish.' },
  { q: 'How do clients approve a decision?', a: 'Clients receive a link, open the decision card, review options and recommendation, then Approve or Request change.' },
  { q: 'Where are my files stored?', a: 'Files are stored securely and can be linked to decisions and milestones. Use Files & Drawings to manage them.' },
];

export function HelpPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="mx-auto max-w-3xl space-y-8 py-12 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">Help</h1>
        <p className="text-muted-foreground">FAQs, guides, and contact.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search FAQs and guides..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Frequently asked questions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-b border-border pb-4 last:border-0 last:pb-0">
              <h3 className="font-medium">{faq.q}</h3>
              <p className="text-sm text-muted-foreground mt-1">{faq.a}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Can’t find what you need? Create a support ticket with logs or artifacts attached.
          </p>
          <Button variant="outline" className="mt-4">
            Contact support
          </Button>
        </CardContent>
      </Card>

      <Button variant="secondary" asChild>
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  );
}
