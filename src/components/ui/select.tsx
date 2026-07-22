import * as React from "react";

import { cn } from "@/lib/utils";

interface SelectContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  value?: string;
  onValueChange?: (value: string) => void;
}

const SelectContext = React.createContext<SelectContextValue>({
  open: false,
  setOpen: () => {},
});

function useSelectContext() {
  return React.useContext(SelectContext);
}

function Select({
  children,
  value,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  value?: string;
  onValueChange?: (value: string) => void;
}) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const open = value !== undefined ? true : internalOpen;
  const setOpen = (next: boolean) => {
    if (value === undefined) {
      setInternalOpen(next);
    }
  };

  return (
    <SelectContext.Provider value={{ open, setOpen, value, onValueChange }}>
      <div data-slot="select" className={cn("relative", className)} {...props}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

function SelectTrigger({ className, children, ...props }: React.ComponentProps<"button">) {
  const { open, setOpen } = useSelectContext();

  return (
    <button
      data-slot="select-trigger"
      className={cn(
        "flex h-8 w-full items-center justify-between rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
        className
      )}
      onClick={() => setOpen(!open)}
      {...props}
    >
      {children}
    </button>
  );
}

function SelectValue({ placeholder, children, ...props }: React.ComponentProps<"span"> & { placeholder?: string }) {
  const { value } = useSelectContext();
  const selectedLabel = children || (value ? String(value) : undefined);

  return (
    <span data-slot="select-value" {...props}>
      {selectedLabel ?? <span className="text-muted-foreground">{placeholder}</span>}
    </span>
  );
}

interface SelectContentProps extends React.ComponentProps<"div"> {
  onClose?: () => void;
}

function SelectContent({ className, children, onClose, ...props }: SelectContentProps) {
  const { onValueChange } = useSelectContext();

  return (
    <div
      data-slot="select-content"
      className={cn(
        "z-50 max-h-72 overflow-auto rounded-lg border bg-background p-1 shadow-md",
        className
      )}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(
            child as React.ReactElement<{ onSelect?: (val: string) => void }>,
            {
              onSelect: (val: string) => {
                onValueChange?.(val);
                onClose?.();
              },
            }
          );
        }
        return child;
      })}
    </div>
  );
}

function SelectItem({ children, className, onSelect, value, ...props }: React.ComponentProps<"div"> & { onSelect?: (val: string) => void; value?: string }) {
  return (
    <div
      data-slot="select-item"
      role="option"
      aria-selected={false}
      className={cn(
        "flex cursor-pointer items-center rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
        className
      )}
      onClick={() => {
        if (value !== undefined) {
          onSelect?.(value);
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
