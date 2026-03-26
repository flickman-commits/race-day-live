interface HeroProps {
  raceName: string;
  raceDate: string;
  startTime: string;
}

export default function Hero({ raceName, raceDate, startTime }: HeroProps) {
  return (
    <div className="text-center pt-10 pb-8">
      <p className="text-[11px] font-bold uppercase tracking-[3px] text-purple mb-3">
        Race Day Live
      </p>
      <h1 className="text-[36px] md:text-[42px] font-bold text-dark leading-[1.1] mb-3">
        {raceName}
      </h1>
      <p className="text-[16px] text-gray mb-2">
        Everything you need to cheer them on.
      </p>
      <p className="text-sm text-gray-light">
        {raceDate} · Start: {startTime}
      </p>
    </div>
  );
}
