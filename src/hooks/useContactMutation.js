import { useMutation } from '@tanstack/react-query';
import {
  submitContactMessage,
  subscribeNewsletter,
} from '../services/contactApi';

export function useContactMutation() {
  return useMutation({
    mutationFn: submitContactMessage,
  });
}

export function useNewsletterMutation() {
  return useMutation({
    mutationFn: subscribeNewsletter,
  });
}
