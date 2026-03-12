import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { decodeChangeRequest } from '../changeRequestCodec';
import type { ChangeRequest } from '@/backend';

export interface ParsedChangeRequest {
  id: bigint;
  title: string;
  details: string;
  pageRef?: string;
  createdAt: number;
  status: 'pending' | 'inProgress' | 'complete';
}

export function useChangeRequests() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ParsedChangeRequest[]>({
    queryKey: ['changeRequests'],
    queryFn: async () => {
      if (!actor) {
        throw new Error('Actor not available');
      }

      const requests: ChangeRequest[] = await actor.getAllChangeRequests();

      const parsed = requests.map((request) => {
        const decoded = decodeChangeRequest(request.description);
        return {
          id: request.id,
          title: decoded.title,
          details: decoded.details,
          pageRef: decoded.pageRef,
          createdAt: decoded.createdAt,
          status: request.status as 'pending' | 'inProgress' | 'complete',
        };
      });

      return parsed.sort((a, b) => b.createdAt - a.createdAt);
    },
    enabled: !!actor && !actorFetching,
  });
}
