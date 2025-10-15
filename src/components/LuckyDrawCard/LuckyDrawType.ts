export type LuckyDrawDataType = {
  id: number;
  title: string;
  description: string;
  coverImage: { fileName: string } | null;
  coverImageId: string | null;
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
