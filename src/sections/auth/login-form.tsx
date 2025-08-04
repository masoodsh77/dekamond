import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import FormProvider, { RHFTextField } from "@/components/hook-form";
import { Button, Stack, Typography } from "@mui/material";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const route = useRouter();

  const LoginSchema = Yup.object().shape({
    phone: Yup.string()
      .required("لطفا شماره موبایل خود را وارد کنید")
      .min(11, "شماره موبایل نباید کمتر از 11رقم باشد")
      .max(11, "شماره موبایل نباید بیشتر از 11رقم باشد")
      .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شود"),
  });

  const defaultValues = {
    phone: "",
  };

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues,
    mode: "onChange",
  });

  const { handleSubmit } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      const res = await axios.get(
        "https://randomuser.me/api/?results=1&nat=us"
      );
      console.log(res.data);
      console.log(data);
      Cookies.set("user", JSON.stringify(res.data.results[0]));
      toast.success("با موفقیت وارد شدید");
      route.push("/dashboard/welcome");
    } catch (error) {
      console.log(error);
      toast.error("خطایی رخ داده لطفا مجددا تلاش کنید");
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Typography variant="caption">شماره موبایل</Typography>
          <RHFTextField
            inputMode="numeric"
            name="phone"
            placeholder="شماره موبایل خود را وارد کنید"
            size="small"
          />
        </Stack>
        <Button variant="contained" fullWidth type="submit">
          ورود
        </Button>
      </Stack>
    </FormProvider>
  );
}
