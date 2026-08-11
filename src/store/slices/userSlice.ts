import { api } from '@/services/api'; // Merkezi api servisini içe aktarıyoruz
import { IUser } from '@/types/datagrid';

export const userSlice = api.injectEndpoints({
  overrideExisting: true, // 👈 Çakışma uyarısını engeller
  endpoints: (builder) => ({
    getUsers: builder.query<IUser[], void>({
      query: () => 'users',
      providesTags: ['Users'],
    }),
  }),
});

export const { useGetUsersQuery } = userSlice;