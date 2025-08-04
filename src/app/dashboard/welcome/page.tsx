"use client";

import { Avatar, Stack, styled, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { UserType } from "@/types/userTypes";

const UserCard = styled(Stack)(({ theme }) => ({
  width: 500,
  height: 100,
  backgroundColor: theme.palette.grey[300],
  borderRadius: 8,
  padding: theme.spacing(10, 2),
  alignItems: "center",
  position: "relative",
}));

export default function WelcomePage() {
  const [user, setUser] = useState<UserType | null>(null);

  const userData = Cookies.get("user");

  useEffect(() => {
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [userData]);

  return (
    <Stack justifyContent="center" alignItems="center" sx={{ my: 20 }}>
      <UserCard>
        <Avatar
          src={user?.picture.large}
          sx={{ width: 150, height: 150, position: "absolute", top: "-90px" }}
        />
        <Typography>Welcome</Typography>
        <Typography variant="h5">
          {user?.name.first} {user?.name.last}
        </Typography>
      </UserCard>
    </Stack>
  );
}
