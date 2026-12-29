import { redirect } from "next/navigation";

// The partner page is now the Partners section. Links already shared still land there.
export default function Page() {
  redirect("/#partners");
}
