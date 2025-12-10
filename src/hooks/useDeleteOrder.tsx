// 注文削除のためのカスタムフック
// useMutationを使用して注文データをサーバーから削除する

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return axios.delete(`http://localhost:3001/orders/${id}`);
    },

    onSuccess: () => {
      // 削除後にオーダー一覧を再取得
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
