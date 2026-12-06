type YearlySummaryHeaderProps = {
  year: number;
};

const YearlySummaryHeader = ({ year }: YearlySummaryHeaderProps) => (
  <div className="space-y-1">
    <h2 className="text-lg font-semibold text-foreground">
      Roczne podsumowanie finansów za {year}
    </h2>
    <p className="max-w-lg text-sm text-muted">
      Podsumowanie roczne: inwestycje, podróże, ubrania/sprzęt sportowy oraz
      szacowany zwrot IP Box.
    </p>
  </div>
);

export default YearlySummaryHeader;
