import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ArrowLeft, Upload, ImagePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const step1Schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

type Step1Data = z.infer<typeof step1Schema>;

export function CreateDecisionPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [optionTitles, setOptionTitles] = useState<string[]>(['', '']);

  const step1Form = useForm<Step1Data>({ resolver: zodResolver(step1Schema) });

  const onStep1 = step1Form.handleSubmit(() => setStep(2));

  const onStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    const filled = optionTitles.filter((t) => t.trim());
    if (filled.length === 0) {
      toast.error('Add at least one option.');
      return;
    }
    toast.success('Decision created and ready to publish.');
    navigate('/dashboard/decisions');
  };

  const addOption = () => setOptionTitles((o) => [...o, '']);
  const removeOption = (i: number) => setOptionTitles((o) => o.filter((_, idx) => idx !== i));

  return (
    <div className="mx-auto max-w-2xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Create decision</h1>
        <p className="text-muted-foreground">Multi-step publisher: info, options, cost, recommendation.</p>
      </div>

      {/* Progress */}
      <div className="flex gap-2">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              'h-2 flex-1 rounded-full',
              s <= step ? 'bg-primary' : 'bg-muted'
            )}
            aria-hidden
          />
        ))}
      </div>

      {step === 1 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Decision info</CardTitle>
            <CardDescription>Title and short description for the decision card.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onStep1} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Kitchen finish options"
                  {...step1Form.register('title')}
                />
                {step1Form.formState.errors.title && (
                  <p className="text-xs text-destructive">{step1Form.formState.errors.title.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (optional)</Label>
                <textarea
                  id="description"
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Brief context for the client"
                  {...step1Form.register('description')}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => navigate('/dashboard/decisions')}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Next: Options
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Options</CardTitle>
            <CardDescription>Add comparison options (images/PDFs can be added in the next step).</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onStep2} className="space-y-4">
              {optionTitles.map((title, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    placeholder={`Option ${i + 1} title`}
                    value={title}
                    onChange={(e) => {
                      const next = [...optionTitles];
                      next[i] = e.target.value;
                      setOptionTitles(next);
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeOption(i)}
                    disabled={optionTitles.length <= 1}
                    aria-label="Remove option"
                  >
                    ×
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addOption} className="gap-2">
                <ImagePlus className="h-4 w-4" />
                Add option
              </Button>
              <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                <Upload className="mx-auto h-8 w-8" />
                <p className="mt-2">Drag and drop images or PDFs for each option, or click to upload.</p>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
                <Button type="submit" variant="primary">
                  Next: Cost & recommendation
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Cost & recommendation</CardTitle>
            <CardDescription>Cost deltas and which option you recommend.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Cost delta fields and recommendation selector would go here. Then: audience & permissions, schedule publish.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  toast.success('Decision published.');
                  navigate('/dashboard/decisions');
                }}
              >
                Publish
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
