"use client";

import { Card, Stack, styled, Typography } from "@mui/material";
import React from "react";
import LoginForm from "../login-form";

const RootStyle = styled(Stack)(({ theme }) => ({
  width: "100vw",
  height: "100vh",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: theme.palette.grey[300],
}));

const CardStyle = styled(Card)(({ theme }) => ({
  width: 500,
  padding: theme.spacing(2),
}));

export default function LoginView() {
  return (
    <RootStyle spacing={2}>
      <Typography variant="h5">به کد چلنج شرکت دکاموند خوش آمدید</Typography>
      <CardStyle>
        <Stack spacing={2}>
          <Typography variant="caption">
            لطفا برای ورود به داشبورد شماره موبایل خود را وارد نمایید
          </Typography>
          <LoginForm />
        </Stack>
      </CardStyle>
    </RootStyle>
  );
}
