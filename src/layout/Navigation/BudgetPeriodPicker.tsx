import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { MONTH_NAMES } from "../../lib/monthNames";
import { Button } from "../../ui/Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../ui/Popover/Popover";

const MIN_BUDGET_YEAR = 2000;
const MAX_BUDGET_YEAR = 2100;
const budgetYears = Array.from(
  { length: MAX_BUDGET_YEAR - MIN_BUDGET_YEAR + 1 },
  (_, index) => MAX_BUDGET_YEAR - index,
);
const budgetMonths = MONTH_NAMES.map((label, index) => ({
  label,
  value: String(index + 1).padStart(2, "0"),
}));

type Props = {
  selectedMonth: string;
  onChange: (month: string) => void;
};

const BudgetPeriodPicker = ({ selectedMonth, onChange }: Props) => {
  const [open, setOpen] = useState(false);
  const [year, month] = selectedMonth.split("-");
  const periodLabel = `${MONTH_NAMES[Number(month) - 1]} ${year}`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          size="lg"
          variant="outline"
          aria-label={`Wybierz miesiąc i rok budżetu, ${periodLabel}`}
          className="gap-2 rounded-xl border-border bg-surface-muted px-3 font-semibold hover:bg-surface-subtle"
        >
          <CalendarDays size={16} aria-hidden="true" className="text-muted" />
          {periodLabel}
          <ChevronDown size={16} aria-hidden="true" className="text-muted" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Okres budżetu"
        sideOffset={8}
        className="max-h-[var(--radix-popover-content-available-height)] w-84 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl p-3 shadow-xl"
      >
        <label className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-surface-subtle px-3 py-2 text-sm font-medium">
          Rok
          <select
            name="year"
            value={year}
            onChange={(event) => onChange(`${event.target.value}-${month}`)}
            className="h-8 cursor-pointer rounded-lg border border-border bg-surface px-2 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {budgetYears.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <div
          role="group"
          aria-label="Miesiąc"
          className="grid grid-cols-3 gap-1"
        >
          {budgetMonths.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              variant={value === month ? "default" : "ghost"}
              aria-pressed={value === month}
              onClick={() => {
                onChange(`${year}-${value}`);
                setOpen(false);
              }}
              className="rounded-lg px-1"
            >
              {label}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default BudgetPeriodPicker;
