export interface RewardFormType {
  name: string;
  description?: string | null;
  coinsRequired: number | null;
  rewardIcon?: File | null;
}

export interface UpdateRewardFormType {
  name?: string | null;
  description?: string | null;
  coinsRequired?: number | null;
  rewardIcon?: File | null;
}

export interface RewardType {
  id: number;
  name: string;
  description: string;
  coinsRequired: number;
  icon: string | null;
}
