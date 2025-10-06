import VideoOptions from "@/components/home/VideoOptions";
import Videos from "@/components/home/Videos";

export default function Home() {
  return (
    <div className="border-t border-[var(--surface-color)]">
      <div className="z-10">
        <VideoOptions />
      </div>
      <Videos />
      <Videos />
      <Videos />
      <Videos />
    </div>
  );
}
