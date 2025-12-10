// ZOD + RHF + MUIで実装した注文フォーム

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import type { Dayjs } from "dayjs";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormHelperText from "@mui/material/FormHelperText";
import dayjs from "dayjs";
import { validation } from "../utils/validation";
import { useCreateOrder } from "../hooks/useCreateOrder";

export type FormData = {
  id?: string;
  product: string;
  quantity: number;
  name: string;
  email: string;
  deliveryDate: Dayjs | null;
  deliveryMethod: string;
  paymentMethod: string;
  remarks?: string;
};

const OrderForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(validation),
    mode: "onChange",
  });

  const { mutate, isPending, isError, isSuccess } = useCreateOrder();

  const onSubmit = (data: FormData) => {
    const values = getValues();
    if (!values.deliveryMethod) {
      alert("配送方法を選択してください");
      return;
    }
    console.log(data);
    mutate(data); // ここで注文データを送信
    reset();
  };

  return (
    <>
      <div className="form-container">
        <h1>Order Form（MUI + RHF + ZOD）</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* 商品名 */}
          <Controller
            name="product"
            control={control}
            defaultValue=""
            // rules={{ required: "  商品名を選択してください" }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth error={!!fieldState.error}>
                <InputLabel id="product-label">商品名</InputLabel>

                <Select {...field} labelId="product-label" label="商品名">
                  <MenuItem value="1">Tシャツ</MenuItem>
                  <MenuItem value="2">デニム</MenuItem>
                  <MenuItem value="3">スラックス</MenuItem>
                  <MenuItem value="4">テーラードジャケット</MenuItem>
                  <MenuItem value="5">ボンバージャケット</MenuItem>
                  <MenuItem value="6">ショートパンツ</MenuItem>
                  <MenuItem value="7">スニーカー</MenuItem>
                  <MenuItem value="8">キャップ</MenuItem>
                </Select>

                {fieldState.error && (
                  <FormHelperText>{fieldState.error.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
          {/* 数量 */}
          <TextField
            label="数量"
            type="number"
            variant="outlined"
            fullWidth
            {...register("quantity", {
              valueAsNumber: true,
              // min: { value: 1, message: "数量は1以上で入力してください" },
            })}
            margin="normal"
            inputProps={{ max: 5 }}
            error={!!errors.quantity}
            helperText={errors.quantity?.message}
          />

          {/* 名前 */}
          <TextField
            id="standard-basic"
            label="名前"
            variant="standard"
            fullWidth
            margin="normal"
            {...register("name", {
              // required: "名前を入力してください",
              // minLength: {
              //   value: 4,
              //   message: "名前は4文字以上で入力してください",
              // },
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
            autoComplete="name"
          />

          {/* メールアドレス */}
          <TextField
            label="メールアドレス"
            variant="outlined"
            type="email"
            fullWidth
            margin="normal"
            {...register("email", {
              // required: "メールアドレスを入力してください",
              // pattern: {
              //   value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              //   message: "正しいメールアドレスを入力してください",
              // },
            })}
            autoComplete="email"
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          {/* 配送日 */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Controller
              name="deliveryDate"
              control={control}
              defaultValue={null}
              // rules={{
              //   validate: (value: Dayjs | null) => {
              //     if (value && value.isBefore(dayjs(), "day")) {
              //       return "過去の日付は選択できません";
              //     }
              //     return true;
              //   },
              // }}
              render={({ field }) => (
                <DatePicker
                  {...field}
                  minDate={dayjs()} // 今日以降に制限
                  onChange={(value) => field.onChange(value)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      margin: "normal",
                    },
                  }}
                />
              )}
            />
          </LocalizationProvider>

          {/* 配送方法 */}
          <Controller
            name="deliveryMethod"
            control={control}
            defaultValue=""
            // rules={{ required: "  配送方法を選択してください" }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth error={!!fieldState.error}>
                <FormLabel component="legend">配送方法</FormLabel>

                <RadioGroup
                  {...field}
                  onChange={(e) => field.onChange(e.target.value)}
                >
                  <FormControlLabel
                    value="standard"
                    control={<Radio />}
                    label="通常配送"
                  />
                  <FormControlLabel
                    value="express"
                    control={<Radio />}
                    label="翌日配送"
                  />
                  <FormControlLabel
                    value="pickup"
                    control={<Radio />}
                    label="店舗受取"
                  />
                </RadioGroup>

                {fieldState.error && (
                  <FormHelperText>{fieldState.error.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

          {/* 支払い方法 */}
          <Controller
            name="paymentMethod"
            control={control}
            defaultValue=""
            // rules={{ required: "  支払方法を選択してください" }}
            render={({ field, fieldState }) => (
              <FormControl fullWidth sx={{ mt: 2 }} error={!!fieldState.error}>
                <InputLabel id="payment-label">支払方法</InputLabel>

                <Select
                  {...field}
                  onChange={(e) => field.onChange(e.target.value)}
                >
                  <MenuItem value="bank">現金振込</MenuItem>
                  <MenuItem value="credit">クレジット</MenuItem>
                  <MenuItem value="paypay">PayPayy</MenuItem>
                </Select>

                {fieldState.error && (
                  <FormHelperText>{fieldState.error.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

          {/* 特記事項 */}
          <TextField
            id="remarks"
            label="特記事項"
            multiline
            fullWidth
            rows={4}
            {...register("remarks")}
            margin="normal"
          />

          <Button
            type="submit"
            variant="contained"
            endIcon={<SendIcon />}
            disabled={isPending}
          >
            {isPending ? "送信中..." : "送信"}
          </Button>
        </form>
        {isSuccess && <p>注文が完了しました</p>}
        {isError && <p>注文に失敗しました</p>}
      </div>
    </>
  );
};

export default OrderForm;
