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

export interface MediaImage {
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
  thumbnailURL?: string | null;
}

export interface Writer {
  id: string;
  name: string;
  bio: string;
  photo?: MediaImage;
  voteCount: number;
  voteTotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface MovieReview {
  id: string;
  title: string;
  content: string;
  movieTitle: string;
  releaseYear: number;
  genre: string;
  votes: number;
  views: number;
  createdAt: string;
  updatedAt: string;
  writer: Writer;
  actors: any[]; // Puoi sostituire con un'interfaccia specifica se necessario
  coverImage?: MediaImage;
  // Aggiungo articleType per allineamento con Article
  articleType?: string;
  // Aggiungo director come opzionale (presente in Article ma non nel JSON)
  director?: string;
}
