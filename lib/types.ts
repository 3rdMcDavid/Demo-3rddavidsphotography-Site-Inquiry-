export interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  event_type: string;
  event_date: string;
  how_they_heard: string;
  status: 'new' | 'contacted';
  created_at: string;
}
