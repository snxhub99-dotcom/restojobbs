
export interface ServiceModule {
  name: string;
  fee: string;
  period: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

export interface RequirementForm {
  restaurantName: string;
  location: string;
  role: string;
  budget: string;
  experience: string;
  urgent: boolean;
}
