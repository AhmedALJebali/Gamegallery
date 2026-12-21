const fieldClass = "p-3 bg-[#1E1410] border border-gray-600 rounded-md text-white placeholder-gray-400";

interface Props {
  name: string;
  placeholder: string;
  type?: string;
  multiline?: boolean;
  className?: string;
}

const FormField = ({ name, placeholder, type = "text", multiline, className = "" }: Props) => {
  if (multiline) {
    return <textarea name={name} rows={9} placeholder={placeholder} aria-label={placeholder} className={`${className} ${fieldClass}`} />;
  }
  return <input name={name} type={type} placeholder={placeholder} aria-label={placeholder} className={`${className} ${fieldClass}`} />;
};

export default FormField;
