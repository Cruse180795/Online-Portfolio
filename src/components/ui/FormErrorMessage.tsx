/* Component Props */
interface FormErrorMessageProps {
  name: string;
  message?: string;
}

export default function FormErrorMessage({ name, message }: FormErrorMessageProps) {
  if (!message) return null;

  return (
    <small id={`${name}-error`} className="block text-xs text-dracula-red">
      {message}
    </small>
  );
}
