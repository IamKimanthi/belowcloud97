import Header from "../components/Header";
import HomeExperience from "../components/HomeExperience";
import PronounCycler from "../components/PronounCycler";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HomeExperience />
      <PronounCycler />
    </main>
  );
}
