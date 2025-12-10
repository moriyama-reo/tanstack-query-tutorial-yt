// 注文作成のためのカスタムフック
// useMutationを使用して注文データをサーバーに送信する

import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type { FormData } from "../components/OrderForm"; // FormData の型をインポート

export const useCreateOrder = () => {
  const mutation = useMutation({
    mutationFn: async (orderData: FormData) => {
      return await axios.post("http://localhost:3001/orders", orderData);
    },
    onSuccess: () => {
      console.log("注文完了");
    },
    onError: (error) => {
      console.error("注文失敗", error);
    },
  });

  return mutation; // mutate, isLoading, isError, isSuccess などを返す
};
