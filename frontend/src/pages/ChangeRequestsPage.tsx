import { Section } from '@/components/layout/Section';
import { ChangeRequestForm } from '@/features/changeRequests/components/ChangeRequestForm';
import { ChangeRequestList } from '@/features/changeRequests/components/ChangeRequestList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileEdit, List } from 'lucide-react';

export default function ChangeRequestsPage() {
  return (
    <Section size="lg">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Website Change Requests</h2>
          <p className="text-muted-foreground text-lg">
            Submit and manage requests for website modifications and updates.
          </p>
        </div>

        <Tabs defaultValue="submit" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="submit" className="gap-2">
              <FileEdit className="h-4 w-4" />
              Submit Request
            </TabsTrigger>
            <TabsTrigger value="view" className="gap-2">
              <List className="h-4 w-4" />
              View Requests
            </TabsTrigger>
          </TabsList>

          <TabsContent value="submit" className="mt-6">
            <ChangeRequestForm />
          </TabsContent>

          <TabsContent value="view" className="mt-6">
            <ChangeRequestList />
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
}
