import { Activity, BatteryCharging, Satellite } from 'lucide-react';

export function EditorialBanner() {
  const pillars = [
    {
      icon: Satellite,
      title: 'Dual-Frequency L1 + L5 GNSS',
      body: 'Consistent split accuracy under tree canopy, urban canyons, and coastal cliffs without GPS drift.',
    },
    {
      icon: Activity,
      title: 'Zero-Noise Run Interface',
      body: 'High-contrast telemetry digits sized for 3:40/km tempo glances—zero social bloat on the dial.',
    },
    {
      icon: BatteryCharging,
      title: 'Multi-Week Autonomy',
      body: 'Charge once before a training block. Up to 90 hours continuous GPS on RC-02 Trail Pro.',
    },
  ];

  return (
    <section id="engineering" className="border-y border-black/8 bg-[#0B0C0E] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src="/images/editorial-runner.jpg"
              alt="Distance runner checking pace on a RUN CAPTURES titanium watch at dawn"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
            Engineering Philosophy
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Distraction removed. Signal amplified.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Every gram and pixel on a RUN CAPTURES instrument serves the stride.
            One tactile knurled crown logs splits cleanly in rain or gloves, and workouts
            auto-sync to Strava, TrainingPeaks, and Apple Health in seconds.
          </p>

          <div className="mt-8 space-y-5">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF4D00]/15 text-[#FF4D00]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

