import { UserType } from "@/types/userTypes";
import { Avatar, Stack, Typography } from "@mui/material";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState<UserType | null>(null);
  const userData = Cookies.get("user");

  useEffect(() => {
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [userData]);

  return (
    <Stack
      direction="row"
      justifyContent={"space-between"}
      sx={{ height: 60, p: 2, bgcolor: "primary.main" }}
    >
      <Typography color="#fff">دکاموند</Typography>
      <Stack direction="row" alignItems="center" gap={2}>
        <Avatar src={user?.picture.medium} />
        <Typography color="#fff">خوش آمدید {user?.name.first}</Typography>
      </Stack>
    </Stack>
  );
}
