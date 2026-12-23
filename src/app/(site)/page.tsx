import Landing from "@/components/Home/Landing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pauline Nahavandi | Creative Portfolio",
  description: "Creative and fullstack portfolio for Pauline Nahavandi.",
};

export default function Home() {
  return (
    <>
      <Landing />
    </>
  );
}
