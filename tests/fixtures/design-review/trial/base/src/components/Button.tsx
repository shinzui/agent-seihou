import { Button as AriaButton, type ButtonProps } from "react-aria-components";

const variants = {
  primary: "bg-primary text-primary-foreground",
  quiet: "bg-background text-foreground border border-border",
};

export function Button({ variant = "primary", ...props }: ButtonProps & { variant?: keyof typeof variants }) {
  return (
    <AriaButton
      {...props}
      className={`inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-sm font-medium outline-none data-focus-visible:ring-2 data-focus-visible:ring-ring data-focus-visible:ring-offset-2 data-disabled:opacity-50 ${variants[variant]}`}
    />
  );
}
