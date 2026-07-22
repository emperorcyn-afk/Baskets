import * as React from "react";

import { cn } from "@/lib/utils";

interface DialogProps extends React.ComponentProps<"div"> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function Dialog({ open, onOpenChange, children, ...props }: DialogProps) {
  return (
    <React.Fragment>
      {open && (
        <div data-slot="dialog">
          <div
            data-slot="dialog-overlay"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => onOpenChange?.(false)}
          />
          <div
            data-slot="dialog-container"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              data-slot="dialog-content"
              role="dialog"
              aria-modal="true"
              className={cn(
                "w-full max-w-lg rounded-xl bg-background p-6 shadow-lg",
                props.className
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {children}
            </div>
          </div>
        </div>
      )}
    </React.Fragment>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-title"
      className={cn("font-heading text-lg font-medium", className)}
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <p
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex items-center justify-end gap-2", className)}
      {...props}
    />
  );
}

function DialogContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-content" className={cn(className)} {...props} />;
}

export {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogContent,
};
