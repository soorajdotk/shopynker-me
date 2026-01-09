export type LuckyDrawDataType = {
  id: number;
  title: string;
  description: string;
  coverImage: { fileName: string } | null;
  coverImageId: number | null;
  startAt: string;
  endAt: string;
  createdBy: number;
  created_at: string;
  winner: {
    publicId: string;
    username: string;
  } | null;
  winnerId: number | null;
};
