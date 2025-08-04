import DashboardLayout from "@/layout/dashboard/Layout";
import React, { PropsWithChildren } from "react";

export default function Layout(props: PropsWithChildren) {
  const { children } = props;
  return <DashboardLayout>{children}</DashboardLayout>;
}
