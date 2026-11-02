import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger,
} from "@radix-ui/react-popover";

import { cn } from "../../lib/utils";
import { Button } from "../../ui/Button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../ui/Command";

export type ComboboxOption = {
  value: string;
  label: string;
};

type ComboboxProps = {
  value: string;
  options: ComboboxOption[];
  onChange: (value: string) => void;
  placeholder: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  className?: string;
  ariaLabel?: string;
  deselectOnRepeat?: boolean;
};

export function Combobox({
  value,
  options,
  onChange,
  placeholder,
  searchPlaceholder,
  emptyMessage = "Nie znaleziono opcji",
  className,
  ariaLabel,
  deselectOnRepeat = false,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((option) => option.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          className={cn(
            "h-10 w-full min-w-0 justify-between rounded-xl border-border bg-surface-muted px-3 text-left text-foreground shadow-none hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-border",
            className,
          )}
        >
          <span className="truncate">{selectedOption?.label ?? placeholder}</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverPortal>
        <PopoverContent
          className="z-[60] max-h-80 w-[--radix-popover-trigger-width] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface p-1 shadow-xl"
          align="start"
          sideOffset={8}
          onWheel={(event) => event.stopPropagation()}
        >
          <Command>
            {searchPlaceholder && <CommandInput placeholder={searchPlaceholder} />}
            <CommandList className="max-h-72 overflow-y-auto overscroll-contain">
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value || "empty"}
                    value={option.label}
                    onSelect={() => {
                      onChange(
                        deselectOnRepeat && option.value === value
                          ? ""
                          : option.value,
                      );
                      setOpen(false);
                    }}
                  >
                    <span className="truncate">{option.label}</span>
                    {option.value === value && (
                      <Check className="ml-auto h-4 w-4 shrink-0" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  );
}
