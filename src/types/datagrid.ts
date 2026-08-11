// --- USER / ALBUM / PHOTO TIPLERI ---
export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface IAlbum {
  userId: number;
  id: number;
  title: string;
}

export interface IPhoto {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

// --- POST / COMMENT TIPLERI (Projede varsa Dursun) ---
export interface IPost {
  id: number;
  userId: number;
  title: string;
  body?: string;
}

export interface IComment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body?: string;
}