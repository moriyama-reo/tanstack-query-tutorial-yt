// ZOD + RHF + MUIで実装したフォーム

import { useForm } from "react-hook-form";
import { validationSchema } from "../utils/validationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import TextField from "@mui/material/TextField";

type FormData = {
  name: string;
  email: string;
  password: string;
};

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(validationSchema),
    mode: "onChange",
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    reset();
  };

  return (
    <>
      <div className="form-container">
        <h1>Login Form（MUI + RHF + ZOD）</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="名前"
            variant="outlined"
            fullWidth
            margin="normal"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          {/* <label htmlFor="name">名前</label>
          <input id="name" type="text" {...register("name")} /> */}
          {/* <p>{errors.name?.message}</p> */}

          <TextField
            // id="outlined-basic"
            label="メールアドレス"
            variant="outlined"
            type="email"
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          {/* <label htmlFor="email">メールアドレス</label>
          <input id="email" type="email" {...register("email")} />
          <p>{errors.email?.message}</p> */}

          <TextField
            // id="outlined-basic"
            label="パスワード"
            variant="standard"
            type="password"
            fullWidth
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          {/* <label htmlFor="password">パスワード</label>
          <input id="password" type="password" {...register("password")} />
          <p>{errors.password?.message}</p> */}

          <Button type="submit" variant="contained" endIcon={<SendIcon />}>
            送信
          </Button>
        </form>
      </div>
    </>
  );
};

export default LoginForm;
