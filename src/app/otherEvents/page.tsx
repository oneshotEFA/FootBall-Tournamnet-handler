import ComingSoon from "@/component/commingsoon";

export default function OtherEvents() {
  return (
    <main className=" mt-20 min-h-screen">
      <ComingSoon
        title="Under Development"
        subtitle="Events for act collage student hold by the collage will be posted here "
        launchAt={new Date(Date.now() + 1500 * 60 * 60 * 24 * 21)}
      />
    </main>
  );
}
