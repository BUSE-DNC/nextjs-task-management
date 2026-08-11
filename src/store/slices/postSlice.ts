import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface IPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface IComment {
  postId: number;
  id?: number; // Yeni oluşturulurken veya silinirken id opsiyonel olabilir
  name?: string;
  email: string;
  body: string;
}

export const postApi = createApi({
  reducerPath: 'postApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3004/' }),
  tagTypes: ['Post', 'Comment'],
  endpoints: (builder) => ({
    
    // 🔹 Postları Çekme
    getPostsByUserId: builder.query<IPost[], number | void>({
      query: (userId) => (userId ? `posts?userId=${userId}` : 'posts'),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Post' as const, id })),
              { type: 'Post', id: 'LIST' },
            ]
          : [{ type: 'Post', id: 'LIST' }],
    }),

    // 🔹 Yorumları Çekme
    getCommentsByPostId: builder.query<IComment[], number | void>({
      query: (postId) => (postId ? `comments?postId=${postId}` : 'comments'),
      providesTags: (result, error, postId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Comment' as const, id })),
              { type: 'Comment', id: postId ? `POST_${postId}` : 'LIST' },
            ]
          : [{ type: 'Comment', id: 'LIST' }],
    }),

    // ➕ Yorum Ekleme
    addComment: builder.mutation<IComment, Omit<IComment, 'id'>>({
      query: (newComment) => ({
        url: 'comments',
        method: 'POST',
        body: newComment,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Comment', id: `POST_${arg.postId}` },
        { type: 'Comment', id: 'LIST' },
      ],
    }),

    // 🗑️ Yorum Silme Mutation'ı (YENİ EKLENDİ)
    deleteComment: builder.mutation<{ success: boolean; id: number }, { id: number; postId: number }>({
      query: ({ id }) => ({
        url: `comments/${id}`,
        method: 'DELETE',
      }),
      // Silme yapıldığında ilgili post'un yorumlarını ve genel yorum listesini otomatik geçersiz kılar
      invalidatesTags: (result, error, { postId }) => [
        { type: 'Comment', id: `POST_${postId}` },
        { type: 'Comment', id: 'LIST' },
      ],
    }),

  }),
});

// Hook'ları Dışa Aktarıyoruz
export const { 
  useGetPostsByUserIdQuery, 
  useGetCommentsByPostIdQuery, 
  useAddCommentMutation,
  useDeleteCommentMutation // 👈 Silme hook'u dışa aktarıldı
} = postApi;