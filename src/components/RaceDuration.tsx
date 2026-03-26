interface RaceDurationProps {
  hasHalf: boolean;
}

export default function RaceDuration({ hasHalf }: RaceDurationProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">
        How long is the race?
      </h2>
      <p className="text-sm text-gray mb-5">
        Here&apos;s what to expect timing-wise.
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-dark p-4 text-center">
          <p className="text-2xl font-bold text-white">26.2</p>
          <p className="text-xs text-gray-light mt-1">miles (full)</p>
        </div>
        {hasHalf && (
          <div className="bg-dark p-4 text-center">
            <p className="text-2xl font-bold text-white">13.1</p>
            <p className="text-xs text-gray-light mt-1">miles (half)</p>
          </div>
        )}
        <div className="bg-dark p-4 text-center">
          <p className="text-2xl font-bold text-white">3:30–5:30</p>
          <p className="text-xs text-gray-light mt-1">typical full finish</p>
        </div>
        {hasHalf && (
          <div className="bg-dark p-4 text-center">
            <p className="text-2xl font-bold text-white">1:45–2:45</p>
            <p className="text-xs text-gray-light mt-1">typical half finish</p>
          </div>
        )}
      </div>
      <p className="text-sm text-gray leading-relaxed">
        The fastest runners will finish the full marathon in about 2 hours 20
        minutes. Most runners finish between 3:30 and 5:30. The course
        officially closes after 7 hours. Plan to be at the finish area for a
        while — the energy is worth it.
      </p>
    </div>
  );
}
