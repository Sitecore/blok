"use client";

import { useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const groups = [
  {
    id: "demo",
    label: "Demo",
    options: ["Alaris", "Mobile App", "Retail Kiosk"],
  },
  {
    id: "products",
    label: "Products",
    options: ["Sync"],
  },
];

export default function NestedCheckboxDemo() {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const toggleGroup = (options: string[]) => {
    setSelectedOptions((current) => {
      const allSelected = options.every((option) => current.includes(option));

      return allSelected
        ? current.filter((option) => !options.includes(option))
        : [...new Set([...current, ...options])];
    });
  };

  const toggleOption = (option: string) => {
    setSelectedOptions((current) =>
      current.includes(option)
        ? current.filter((selectedOption) => selectedOption !== option)
        : [...current, option],
    );
  };

  return (
    <fieldset className="space-y-3 p-4">
      <legend className="mb-3 text-sm font-medium">Channel</legend>
      {groups.map((group) => {
        const selectedCount = group.options.filter((option) =>
          selectedOptions.includes(option),
        ).length;
        const groupChecked =
          selectedCount === group.options.length
            ? true
            : selectedCount > 0
              ? "indeterminate"
              : false;

        return (
          <div key={group.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox
                id={`nested-checkbox-${group.id}`}
                aria-label={`Select all ${group.label} options`}
                checked={groupChecked}
                onCheckedChange={() => toggleGroup(group.options)}
              />
              <Label htmlFor={`nested-checkbox-${group.id}`}>
                {group.label}
              </Label>
            </div>
            <div className="ml-6 grid gap-2 border-l pl-4">
              {group.options.map((option) => {
                const id = `nested-checkbox-${group.id}-${option
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`;

                return (
                  <div key={option} className="flex items-center gap-2">
                    <Checkbox
                      id={id}
                      checked={selectedOptions.includes(option)}
                      onCheckedChange={() => toggleOption(option)}
                    />
                    <Label htmlFor={id} className="font-normal">
                      {option}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}
