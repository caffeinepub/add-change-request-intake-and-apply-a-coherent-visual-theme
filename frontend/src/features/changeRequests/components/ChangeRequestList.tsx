import { useChangeRequests } from '../hooks/useChangeRequests';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Calendar, FileText, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function ChangeRequestList() {
  const { data: requests, isLoading, error } = useChangeRequests();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to load change requests. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center space-y-2">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="text-lg font-semibold">No change requests yet</h3>
            <p className="text-muted-foreground">
              Submit your first change request using the form above.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getStatusVariant = (status: string): 'default' | 'secondary' | 'outline' => {
    switch (status) {
      case 'pending':
        return 'secondary';
      case 'inProgress':
        return 'default';
      case 'complete':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const getStatusLabel = (status: string): string => {
    switch (status) {
      case 'pending':
        return 'Submitted';
      case 'inProgress':
        return 'In Progress';
      case 'complete':
        return 'Complete';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <Card key={request.id.toString()}>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <CardTitle className="text-xl">{request.title}</CardTitle>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {request.createdAt > 0
                      ? new Date(request.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : 'Date unknown'}
                  </div>
                  {request.pageRef && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {request.pageRef}
                      </div>
                    </>
                  )}
                </div>
              </div>
              <Badge variant={getStatusVariant(request.status)}>
                {getStatusLabel(request.status)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{request.details}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
