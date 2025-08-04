import { Button, Stack, styled } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";
import Cookies from "js-cookie";

const RootStyle = styled(Stack)(({ theme }) => ({
  backgroundColor: theme.palette.grey[200],
  height: "calc(100vh - 60px)",
  padding: theme.spacing(2),
}));

export default function Sidebar() {
  const route = useRouter();

  const handleLogOut = () => {
    Cookies.remove("user");
    route.push("/auth/login");
  };
  return (
    <RootStyle>
      <Button onClick={handleLogOut}>خروج</Button>
    </RootStyle>
  );
}
