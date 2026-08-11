import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { IAlbum } from '@/types/datagrid';
export type { IAlbum };

export interface IPhoto {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export const albumApi = createApi({
  reducerPath: 'albumApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3004/' }),
  endpoints: (builder) => ({
    // Tüm albümleri getirir (/albums için)
    getAlbums: builder.query<IAlbum[], void>({
      query: () => 'albums',
    }),
    
    // Kullanıcının albümlerini getirir (Kullanıcı detayındaki sekme için)
    getAlbumsByUserId: builder.query<IAlbum[], number>({
      query: (userId) => `albums?userId=${userId}`,
    }),

    // Seçilen albümün detayını getirir
    getAlbumById: builder.query<IAlbum, number>({
      query: (id) => `albums/${id}`,
    }),

    // O albüme ait fotoğrafları getirir (/albums/[id] veya albüm kartına tıklanınca)
    getPhotosByAlbumId: builder.query<IPhoto[], number>({
      query: (albumId) => `photos?albumId=${albumId}`,
      transformResponse: (response: IPhoto[]) => {
        return response.map((photo) => ({
          ...photo,
          // Kartlar için net (400x400) görsel
          thumbnailUrl: `https://picsum.photos/seed/${photo.id}/400/400`,
          // Büyütüldüğünde görünecek yüksek çözünürlüklü (1000x1000) görsel
          url: `https://picsum.photos/seed/${photo.id}/1000/1000`,
        }));
      },
    }),
  }),
});

export const {
  useGetAlbumsQuery,
  useGetAlbumsByUserIdQuery,
  useGetAlbumByIdQuery,
  useGetPhotosByAlbumIdQuery,
} = albumApi;