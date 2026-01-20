
export interface ServiceItem {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  title: string;
  description: string;
  cost: number;
  type: 'offer' | 'need';
  category: string;
  urgent?: boolean;
  distance?: string;
  imageUrl?: string;
}

export interface UserStats {
  balance: number;
  impactPercentage: number;
  received: number;
  given: number;
  net: number;
}
