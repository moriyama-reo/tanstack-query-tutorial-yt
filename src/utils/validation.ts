// Zodを使用して注文フォームのバリデーションスキーマを定義する

import { z } from "zod";
import dayjs, { Dayjs } from "dayjs";

export const validation = z.object({
  product: z.string().nonempty("商品名を選択してください"),
  quantity: z.number().min(1, "数量は1以上で入力してください"),
  name: z
    .string()
    .nonempty("名前を入力してください")
    .min(4, "名前は4文字以上で入力してください"),
  email: z
    .string()
    .nonempty("メールアドレスを入力してください")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
      message: "正しいメールアドレスを入力してください",
    }),
  deliveryMethod: z.string().nonempty("配送方法を選択してください"),
  paymentMethod: z.string().nonempty("支払方法を選択してください"),
  deliveryDate: z
    .custom<Dayjs>((val) => dayjs.isDayjs(val), {
      message: "有効な日付を選択してください",
    })
    .nullable()
    .refine(
      (val) =>
        val === null ||
        val.isSame(dayjs(), "day") ||
        val.isAfter(dayjs(), "day"),
      {
        message: "過去の日付は選択できません",
      }
    ),
  remarks: z.string().optional(),
});
