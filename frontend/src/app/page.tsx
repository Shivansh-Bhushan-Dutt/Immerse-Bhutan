import type { Metadata } from "next";
import { Home } from "@/components/pages/home";
import { getPageInfo } from "@/data/routes";

const info = getPageInfo("/");
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: "Immerse Bhutan", description: info.intro, images: [info.image], type: "website", url: "/" },
};

export default Home;
