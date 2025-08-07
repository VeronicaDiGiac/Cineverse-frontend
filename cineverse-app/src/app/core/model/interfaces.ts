export interface Article {
  id: string;
  title: string;
  content: string;
  articleType: string;
  movieTitle?: string;
  genre?: string[];
  votes: number;
  views: number;
  createdAt: string;
  updatedAt: string;
  writer?: {
    id: string;
    name: string;
    bio: string;
    photo?: {
      id: string;
      url: string;
      alt: string;
      filename: string;
      mimeType: string;
      filesize: number;
      width: number;
      height: number;
      focalX: number;
      focalY: number;
      createdAt: string;
      updatedAt: string;
    };
    voteCount: number;
    voteTotal: number;
  };
  actors?:
    | {
        actorName: string;
        id: string;
      }[];
  director?: string;
  coverImage?: {
    id: string;
    url: string;
    alt: string;
    filename: string;
    mimeType: string;
    filesize: number;
    width: number;
    height: number;
    focalX: number;
    focalY: number;
    createdAt: string;
    updatedAt: string;
  };
}
