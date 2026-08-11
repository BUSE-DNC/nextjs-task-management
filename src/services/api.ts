import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// --- Tipler (Interfaces) ---
export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address?: any;
  phone?: string;
  website?: string;
  company?: any;
}

export interface IPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface ITodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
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

// --- API Servisi ---
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3004',
  }),
  tagTypes: ['Users', 'Posts', 'Comments', 'Todos', 'Albums', 'Photos'],
  endpoints: (builder) => ({
    // 1. Kullanıcı Sorguları
    getUsers: builder.query<IUser[], void>({
      query: () => '/users',
      providesTags: ['Users'],
    }),
    getUserById: builder.query<IUser, number | string>({
      query: (userId) => `/users/${userId}`,
      providesTags: ['Users'],
    }),

    // 2. Post Sorguları
    getPostsByUserId: builder.query<IPost[], number | string>({
      query: (userId) => `/posts?userId=${userId}`,
      providesTags: ['Posts'],
    }),

    // 3. Todo Sorguları
    getTodosByUserId: builder.query<ITodo[], number | string>({
      query: (userId) => `/todos?userId=${userId}`,
      providesTags: ['Todos'],
    }),

    // 4. Albüm Sorguları
    getAlbumsByUserId: builder.query<IAlbum[], number | string>({
      query: (userId) => `/albums?userId=${userId}`,
      providesTags: ['Albums'],
    }),

    // 5. Fotoğraf Sorguları
    getPhotos: builder.query<IPhoto[], void>({
      query: () => '/photos',
      providesTags: ['Photos'],
    }),
    getPhotosByAlbumId: builder.query<IPhoto[], number | string>({
      query: (albumId) => `/photos?albumId=${albumId}`,
      providesTags: ['Photos'],
    }),
  }),
});

// --- Bütün Hook'ların Dışa Aktarılması ---
export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useGetPostsByUserIdQuery,
  useGetTodosByUserIdQuery,
  useGetAlbumsByUserIdQuery,
  useGetPhotosQuery,
  useGetPhotosByAlbumIdQuery,
} = api;