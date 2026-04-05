export interface Idea {
  id: string;
  title: string;
  category: string;
  description: string;
  raised: number;
  goal: number;
  likes: number;
  comments: number;
  imageUrl: string;
  liked?: boolean;
}
