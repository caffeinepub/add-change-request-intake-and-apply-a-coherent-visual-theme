import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { encodeChangeRequest } from '../changeRequestCodec';
import { toast } from 'sonner';

interface SubmitChangeRequestParams {
  title: string;
  details: string;
  pageRef?: string;
}

export function useSubmitChangeRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, details, pageRef }: SubmitChangeRequestParams) => {
      if (!actor) {
        throw new Error('Actor not available. Please ensure you are logged in.');
      }

      const encodedDescription = encodeChangeRequest(title, details, pageRef);
      const requestId = await actor.submitChangeRequest(encodedDescription);
      return requestId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['changeRequests'] });
      toast.success('Change request submitted successfully!');
    },
    onError: (error: Error) => {
      const errorMessage = error.message || 'Failed to submit change request';
      toast.error(errorMessage);
      console.error('Submit change request error:', error);
    },
  });
}
