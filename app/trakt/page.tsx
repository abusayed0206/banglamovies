import type { Metadata } from "next";
import TraktStats from "../components/TraktStats";

export const metadata: Metadata = {
  title: "সাঈদের Trakt পরিসংখ্যান | বাংলা চলচ্চিত্র",
  description: "সাঈদের ব্যক্তিগত সিনেমা ও টিভি দেখার পরিসংখ্যান এবং সাম্প্রতিক ইতিহাস।",
};

export default function TraktPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <TraktStats detailed />
    </div>
  );
}
