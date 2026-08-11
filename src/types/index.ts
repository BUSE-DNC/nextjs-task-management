export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  password?: string; // YENİ
  role?: 'admin' | 'user'; // YENİ
  phone?: string;
  website?: string;
  company?: {
    name?: string;
    catchPhrase?: string;
    bs?: string;
  };
  address?: {
    street?: string;
    suite?: string;
    city?: string;
    zipcode?: string;
    geo?: {
      lat?: string;
      lng?: string;
    };
  };
}

export interface IToDo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}