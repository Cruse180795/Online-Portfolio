/* Component Props */
interface FormLabelProps {
  htmlFor: string;
  label: string;
}

export default function FormLabel({ htmlFor, label }: FormLabelProps) {
  return (
    <label htmlFor={htmlFor} className="text-sm text-dracula-cyan">
      <span aria-hidden="true">const </span>
      <span className="text-dracula-fg">{label}</span>
      <span aria-hidden="true">
        {" "}
        = <span className="text-dracula-purple">*</span>
      </span>
    </label>
  );
}
