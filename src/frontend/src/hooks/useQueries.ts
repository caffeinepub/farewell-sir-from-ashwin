import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetAllMessages() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, string]>>({
    queryKey: ["messages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      message,
    }: { name: string; message: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitMessage(name, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}

export function useGetAllPhotos() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["photos"],
    queryFn: async () => {
      if (!actor) return [];
      const photos = await actor.getAllPhotos();
      return photos.map((p) => p.getDirectURL());
    },
    enabled: !!actor && !isFetching,
  });
}
