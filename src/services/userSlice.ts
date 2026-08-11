import { uniqueId } from "../helpers";
import { IUser } from "../types";
import { api } from "./api";

const apiEndPoint = "/users";

export const usersSlice = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getUsers: builder.query<IUser[], void>({
      query: () => ({
        url: apiEndPoint,
      }),
      providesTags: ["Users"],
      transformResponse: (res: IUser[]) => {
        if (!Array.isArray(res)) return [];
        // Mutasyon engeli için clone alıp sıralıyoruz
        return [...res].sort((p: IUser, n: IUser) => Number(n.id) - Number(p.id));
      },
    }),
    getUser: builder.query<IUser, number | string>({
      query(id) {
        return {
          url: `${apiEndPoint}/${id}`,
        };
      },
      providesTags: ["Users"],
    }),
    createUser: builder.mutation<IUser, Partial<IUser>>({
      query(user) {
        const payload = {
          ...user,
          id: user.id || uniqueId(),
        };
        return {
          url: apiEndPoint,
          method: "POST",
          credentials: "include",
          body: payload,
        };
      },
      invalidatesTags: ["Users"],
    }),
    updateUser: builder.mutation<IUser, Partial<IUser> & { id: number | string }>({
      query({ id, ...user }) {
        return {
          url: `${apiEndPoint}/${id}`,
          method: "PATCH",
          body: user,
        };
      },
      invalidatesTags: ["Users"],
    }),
    deleteUser: builder.mutation<{}, number | string>({
      query(id) {
        return {
          url: `${apiEndPoint}/${id}`,
          method: "DELETE",
          credentials: "include",
        };
      },
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersSlice;

export const userEndPoint = apiEndPoint;