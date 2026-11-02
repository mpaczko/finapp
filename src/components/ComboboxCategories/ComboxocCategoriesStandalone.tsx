import { useCategoriesQuery } from "../../features/categories/queries";
import { cn } from "../../lib/utils";
import { Combobox } from "../Combobox";

type ComboboxCategoriesProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
  placeholder?: string;
};

export function ComboboxCategoriesStandalone({
  value,
  onChange,
  label,
  className,
  placeholder = "Wybierz kategorię...",
}: ComboboxCategoriesProps) {
  const { data: categories = [] } = useCategoriesQuery();

  return (
    <div className={cn("text-start flex-1 min-w-[200px] w-full", className)}>
      {label && (
        <label className="flex gap-1 font-lexend text-sm font-normal">
          {label}
        </label>
      )}

      <Combobox
        value={value}
        options={categories.map((category) => ({
          value: category.name,
          label: category.name,
        }))}
        onChange={onChange}
        placeholder={placeholder}
        searchPlaceholder="Wyszukaj kategorię..."
        emptyMessage="Nie znaleziono kategorii"
        deselectOnRepeat
      />
    </div>
  );
}
