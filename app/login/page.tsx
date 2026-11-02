import { redirect } from "next/navigation";

// /login is a shortcut to the real login page.
export default function LoginRedirect() {
  redirect("/admin/login");
}
