import { uniqueId } from "../helpers";
import { IToDo } from "../types";
import { api } from "./api";

const userEndPoint = "/users";
const apiEndPoint = "/todos";

export const todoSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Kullanıcı bazlı görevler (Mevcut olan - Dokunmadık)
    getTodos: builder.query<IToDo[], number>({
      query: (userId) => ({
        url: `${userEndPoint}/${userId}${apiEndPoint}`,
      }),
    }),

    // 2. TÜM GÖREVLER (Yeni Eklenen - Yönetim Paneli için)
    // Parametresiz çağrılacağı için "void" tipi verdik, TypeScript artık kızmayacak!
    getAllTodos: builder.query<IToDo[], void>({
      query: () => ({
        url: apiEndPoint,
      }),
    }),

    getTodoById: builder.query<IToDo, number>({
      query(id) {
        return {
          url: `${apiEndPoint}/${id}`,
        };
      },
    }),

    createTodo: builder.mutation<IToDo, IToDo>({
      query(todo) {
        return {
          url: apiEndPoint,
          method: "POST",
          body: {
            ...todo,
            id: uniqueId(),
          },
        };
      },
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          
          // Kullanıcı bazlı listenin önbelleğini güncelle (getTodos)
          dispatch(
            todoSlice.util.updateQueryData("getTodos", Number(arg.userId), (draft) => {
              if (draft) {
                draft.unshift(data);
              }
            })
          );

          // Genel listenin de anlık güncellenmesi için önbelleğini güncelle (getAllTodos)
          dispatch(
            todoSlice.util.updateQueryData("getAllTodos", undefined, (draft) => {
              if (draft) {
                draft.unshift(data);
              }
            })
          );
        } catch {}
      },
    }),

    updateTodo: builder.mutation<IToDo, { id: number; todo: IToDo }>({
      query({ id, todo }) {
        return {
          url: `${apiEndPoint}/${id}`,
          method: "PATCH",
          body: todo,
        };
      },
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          const targetUserId = Number(arg.todo?.userId || data?.userId);
          
          // 1. Kullanıcı bazlı önbelleği güncelle
          if (targetUserId) {
            dispatch(
              todoSlice.util.updateQueryData(
                "getTodos",
                targetUserId,
                (draft) => {
                  if (draft) {
                    const index = draft.findIndex((draftTodo) => draftTodo.id === data.id);
                    if (index !== -1) {
                      draft[index] = data;
                    }
                  }
                }
              )
            );
          }

          // 2. Genel önbelleği (Yönetim Paneli istatistikleri için) güncelle
          dispatch(
            todoSlice.util.updateQueryData("getAllTodos", undefined, (draft) => {
              if (draft) {
                const index = draft.findIndex((draftTodo) => draftTodo.id === data.id);
                if (index !== -1) {
                  draft[index] = data;
                }
              }
            })
          );
        } catch {}
      },
    }),

    deleteTodo: builder.mutation<{}, IToDo>({
      query(todo) {
        return {
          url: `${apiEndPoint}/${todo.id}`,
          method: "DELETE",
        };
      },
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
          const targetUserId = Number(arg.userId);
          
          // 1. Kullanıcı bazlı önbellekten sil
          if (targetUserId) {
            dispatch(
              todoSlice.util.updateQueryData("getTodos", targetUserId, (draft) => {
                if (draft) {
                  const index = draft.findIndex((draftTodo) => String(draftTodo.id) === String(arg.id));
                  if (index !== -1) {
                    draft.splice(index, 1);
                  }
                }
              })
            );
          }

          // 2. Genel önbellekten sil
          dispatch(
            todoSlice.util.updateQueryData("getAllTodos", undefined, (draft) => {
              if (draft) {
                const index = draft.findIndex((draftTodo) => String(draftTodo.id) === String(arg.id));
                if (index !== -1) {
                  draft.splice(index, 1);
                }
              }
            })
          );
        } catch {}
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetTodoByIdQuery,
  useGetTodosQuery,
  useGetAllTodosQuery, // 👈 Yeni eklenen query kancası
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todoSlice;