import {
  ChevronDownIcon,
  ListFilterIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { getActiveFilterToolbarCount } from "@/lib/filter-toolbar";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Field, FieldGroup } from "./ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export interface FilterToolbarOption {
  label: string;
  value: string | null;
}

export interface FilterToolbarFilter {
  id: string;
  label: string;
  onValueChange: (value: string | null) => void;
  options: ReadonlyArray<FilterToolbarOption>;
  value: string | null;
}

export interface FilterToolbarSearch {
  label: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  value: string;
}

export interface FilterToolbarProps {
  className?: string;
  filters?: ReadonlyArray<FilterToolbarFilter>;
  search?: FilterToolbarSearch;
}

export function FilterToolbar({
  className,
  filters = [],
  search,
}: FilterToolbarProps) {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const activeFilterCount = useMemo(
    () =>
      getActiveFilterToolbarCount(
        Object.fromEntries(filters.map((filter) => [filter.id, filter.value])),
      ),
    [filters],
  );

  function clearFilters() {
    filters.forEach((filter) => {
      filter.onValueChange(null);
    });
  }

  function renderFilterControls() {
    return filters.map((filter) => (
      <Field className="md:w-44" key={filter.id}>
        <Select
          items={filter.options}
          onValueChange={filter.onValueChange}
          value={filter.value}
        >
          <SelectTrigger aria-label={`${filter.label}で絞り込み`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {filter.options.map((option) => (
                <SelectItem key={option.value ?? "all"} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    ));
  }

  return (
    <FieldGroup className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        {search && (
          <Field className="md:max-w-sm">
            <InputGroup>
              <InputGroupInput
                aria-label={search.label}
                onChange={(event) => search.onValueChange(event.target.value)}
                placeholder={search.placeholder}
                value={search.value}
              />
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
        )}

        {filters.length > 0 && (
          <div className="hidden flex-wrap items-center gap-3 md:flex">
            {renderFilterControls()}
            {activeFilterCount > 0 && (
              <Button onClick={clearFilters} size="sm" variant="ghost">
                <XIcon data-icon="inline-start" />
                条件をクリア
              </Button>
            )}
          </div>
        )}
      </div>

      {filters.length > 0 && (
        <Collapsible
          className="md:hidden"
          onOpenChange={setIsMobileFiltersOpen}
          open={isMobileFiltersOpen}
        >
          <CollapsibleTrigger
            render={
              <Button className="w-full justify-between" variant="outline" />
            }
          >
            <ListFilterIcon data-icon="inline-start" />
            <span className="flex-1 text-left">
              絞り込み（{activeFilterCount}）
            </span>
            <ChevronDownIcon data-icon="inline-end" />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-3">
            <FieldGroup className="flex flex-col gap-3">
              {renderFilterControls()}
              {activeFilterCount > 0 && (
                <Button onClick={clearFilters} variant="outline">
                  <XIcon data-icon="inline-start" />
                  条件をクリア
                </Button>
              )}
            </FieldGroup>
          </CollapsibleContent>
        </Collapsible>
      )}
    </FieldGroup>
  );
}
