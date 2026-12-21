import SpeakerGrid from "@/components/speakers/SpeakerGrid";
export default function SpeakersPage() {
  return (
    <section className="speakers-page grid gap-300">
      <h1 className="text-preset-2-mobile md:text-preset-2-tablet lg:text-preset-2 text-green-200">
        // Speakers
      </h1>
      <hr className="border-neutral-600" />
      <SpeakerGrid />
    </section>
  );
}
