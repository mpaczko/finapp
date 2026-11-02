import { useFormContext } from "react-hook-form";
import { useCategoriesQuery } from "../../features/categories/queries";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/Form";
import { cn } from "../../lib/utils";
import { Combobox } from "../Combobox";

type ComboboxCategoriesProps = {
  name: "category";
  label?: string;
  className?: string;
};

export function ComboboxCategories({
  name,
  label,
  className,
}: ComboboxCategoriesProps) {
  const { control } = useFormContext();
  const { data: categories = [] } = useCategoriesQuery();

  return (
    <FormField
      name={name}
      control={control}
      render={({ field }) => (
        <FormItem
          className={cn("text-start flex-1 min-w-[200px] w-full", className)}
        >
          {label && (
            <FormLabel className="flex gap-1 text-sm font-medium text-foreground-soft">
              {label}
            </FormLabel>
          )}
          <FormControl>
            <Combobox
              value={field.value ?? ""}
              options={categories.map((category) => ({
                value: category.name,
                label: category.name,
              }))}
              onChange={field.onChange}
              placeholder="Wybierz kategorię..."
              searchPlaceholder="Wyszukaj kategorię..."
              emptyMessage="Nie znaleziono kategorii"
              deselectOnRepeat
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
