import HomeClient from "./components/HomeClient";
import { getSession } from "@/lib/getSession";



export default async function Home() {
  const session =await getSession(); // Call the getSession function to retrieve the session information

  return (
    <>
    <HomeClient email={session?.user?.email!} />
    </>
  );
}
