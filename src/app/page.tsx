import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies();
  const user = cookieStore.get("user");

  if (Boolean(user)) {
    redirect("/dashboard/welcome");
  } else {
    redirect("/auth/login");
  }
}
