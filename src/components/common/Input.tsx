interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  register?: any;
  name?: string;
}

function Input({
  label,
  type = "text",
  placeholder,
  register,
  name,
}: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        {...(register && name ? register(name) : {})}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default Input;