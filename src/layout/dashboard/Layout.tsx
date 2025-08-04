"use client";

import { Grid, Stack } from "@mui/material";
import React, { PropsWithChildren, useEffect } from "react";
import Navbar from "./navbar";
import Sidebar from "./sidebar";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function DashboardLayout(props: PropsWithChildren) {
  const { children } = props;

  const route = useRouter();

  const user = Cookies.get("user");
  useEffect(() => {
    if (!user) {
      route.push("/auth/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <Stack>
      <Navbar />
      <Grid container>
        <Grid size={1}>
          <Sidebar />
        </Grid>
        <Grid size={11}>{children}</Grid>
      </Grid>
    </Stack>
  );
}
