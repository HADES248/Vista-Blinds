import { redirect } from "next/navigation";

// Home page simply sends visitors to the collection page.
export default function Home() {
  redirect("/window-blinds");
}
