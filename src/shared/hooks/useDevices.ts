import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { deviceService } from '../services/device.service';
import { DeviceStatus, Device, CreateDevicePayload } from '../types/domain';

export const useDevices = () => {
  return useQuery({
    queryKey: ['devices'],
    queryFn: () => deviceService.getDevices(),
  });
};

export const useDeviceDetail = (id: string) => {
  return useQuery({
    queryKey: ['device', id],
    queryFn: () => deviceService.getDeviceById(id),
    enabled: !!id,
  });
};

export const useAdvanceDeviceState = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: DeviceStatus }) =>
      deviceService.advanceStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ['devices'] });
      const previousDevices = queryClient.getQueryData<Device[]>(['devices']);
      // Optimistic update
      if (previousDevices) {
        queryClient.setQueryData<Device[]>(
          ['devices'],
          (old) => old?.map((d) => (d.id === id ? { ...d, status } : d)) ?? [],
        );
      }
      return { previousDevices };
    },
    onError: (_err, _newTodo, context) => {
      if (context?.previousDevices) {
        queryClient.setQueryData(['devices'], context.previousDevices);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
  });
};

export const useCreateDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDevicePayload) => deviceService.createDevice(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
  });
};
