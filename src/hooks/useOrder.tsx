// 注文取得のためのカスタムフック
// useQueryを使用して注文データをサーバーから取得する

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { FormData } from "../components/OrderForm";

const useOrder = () => {
  return useQuery<FormData[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data } = await axios.get<FormData[]>(
        "http://localhost:3001/orders"
      );

      return data;
    },
  });
};

export default useOrder;
