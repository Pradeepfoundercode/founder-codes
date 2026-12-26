import { useMutation } from '@tanstack/react-query';
import { submitContactMessage } from '../services/contactApi';

export function useContactMutation() {
  return useMutation({
    mutationFn: submitContactMessage,
  });
}
