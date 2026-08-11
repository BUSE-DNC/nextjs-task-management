import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface IPhoto {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

interface IAlbum {
  userId: number;
  id: number;
  title: string;
}

export const photoApi = createApi({
  reducerPath: 'photoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3004/' }),
  endpoints: (builder) => ({
    getPhotosByUserId: builder.query<IPhoto[], number | undefined>({
      async queryFn(userId, _queryApi, _extraOptions, fetchWithBQ) {
        if (!userId) {
          const photosRes = await fetchWithBQ('photos');
          return photosRes.data
            ? { data: photosRes.data as IPhoto[] }
            : { error: photosRes.error as any };
        }

        // 1. Aşama: Seçilen kullanıcının albümlerini getir (örn: userId 1'in 10 albümü, userId 2'nin 10 albümü)
        const albumsRes = await fetchWithBQ(`albums?userId=${userId}`);
        if (albumsRes.error) return { error: albumsRes.error as any };

        const albums = albumsRes.data as IAlbum[];
        if (!albums || albums.length === 0) return { data: [] };

        // 2. Aşama: O kullanıcının albümlerine ait fotoğrafları çek (photos?albumId=1&albumId=2...)
        const queryParams = albums.map((album) => `albumId=${album.id}`).join('&');
        const photosRes = await fetchWithBQ(`photos?${queryParams}`);

        if (photosRes.error) return { error: photosRes.error as any };

        return { data: photosRes.data as IPhoto[] };
      },
    }),
  }),
});

export const { useGetPhotosByUserIdQuery } = photoApi;