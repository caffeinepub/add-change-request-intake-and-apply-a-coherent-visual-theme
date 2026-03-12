import { useState } from 'react';
import { useSubmitChangeRequest } from '../hooks/useSubmitChangeRequest';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, Send } from 'lucide-react';

export function ChangeRequestForm() {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [pageRef, setPageRef] = useState('');

  const { mutate: submitRequest, isPending } = useSubmitChangeRequest();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) {
      return;
    }

    submitRequest(
      {
        title: title.trim(),
        details: details.trim(),
        pageRef: pageRef.trim() || undefined,
      },
      {
        onSuccess: () => {
          setTitle('');
          setDetails('');
          setPageRef('');
        },
      }
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit a Change Request</CardTitle>
        <CardDescription>
          Describe the changes you'd like to see on the website. Be as specific as possible to help us understand your needs.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder="Brief summary of the change"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="details">Details *</Label>
            <Textarea
              id="details"
              placeholder="Describe the change in detail. What should be modified, added, or removed?"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              required
              disabled={isPending}
              rows={6}
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="pageRef">Page or Area Reference</Label>
            <Input
              id="pageRef"
              placeholder="e.g., Homepage, About page, Contact form (optional)"
              value={pageRef}
              onChange={(e) => setPageRef(e.target.value)}
              disabled={isPending}
            />
          </div>

          <Button type="submit" disabled={isPending || !title.trim() || !details.trim()} className="w-full gap-2">
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Submit Request
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
