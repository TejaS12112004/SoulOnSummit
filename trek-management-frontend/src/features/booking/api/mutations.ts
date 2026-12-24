import { useMutation, useQueryClient } from '@tanstack/react-query';
import bookingService from '@/services/bookingService';
import { queryKeys } from '@/api/queryKeys';
import type { CreateBookingRequestDto, CreateBookingResponseDto } from '@/types/api';

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation<CreateBookingResponseDto, Error, CreateBookingRequestDto>({
    mutationFn: (payload: CreateBookingRequestDto) => bookingService.create(payload),
    onSettled: () => {
      // On failure too: the batch may have just filled up or closed
      queryClient.invalidateQueries({ queryKey: ['treks'] });
      queryClient.invalidateQueries({ queryKey: queryKeys.departures.all() });
      queryClient.invalidateQueries({ queryKey: queryKeys.home.all() });
    },
  });
};
