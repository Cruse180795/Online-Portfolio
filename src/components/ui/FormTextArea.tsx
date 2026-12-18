/* Type Import */
import type { ComponentProps } from "react";

/* Component Props */
interface FormTextAreaProps extends ComponentProps<"textarea"> {
  name: string;
  error?: boolean;
}

export default function FormTextArea({
  name,
  error = false,
  required = true,
  className = "",
  ...props
}: FormTextAreaProps) {
  return (
    <textarea
      id={name}
      name={name}
      required={required}
      aria-invalid={error}
      aria-describedby={error ? `${name}-error` : undefined}
      className={`border resize-y px-4 py-3 bg-dracula-darker rounded-xl text-sm text-dracula-fg/80 placeholder:text-dracula-comment caret-dracula-purple focus:outline-none focus:ring-1 ${
        error
          ? "border-dracula-red focus:border-dracula-red focus:ring-dracula-red"
          : "border-dracula-current focus:border-dracula-purple focus:ring-dracula-purple"
      } ${className}`}
      {...props}
    />
  );
}
