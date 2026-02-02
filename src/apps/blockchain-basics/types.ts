export interface Challenge {
  id: number;
  title: string;
  description: string;
  scenario: string;
  recipient: {
    name: string;
    location: string;
    type: 'person' | 'charity' | 'business';
  };
  amount: string;
  failureReason: string;
  failureMessage: string;
  completed: boolean;
}
