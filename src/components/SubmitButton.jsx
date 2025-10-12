import { Loader2 } from "lucide-react";

export default function SubmitButton({
  children,
  loading = false,
  disabled = false,
  fullWidth = false,  
  className = "",
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white 
                  transition disabled:bg-gray-400 disabled:cursor-not-allowed
                  ${loading 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-green-600 hover:bg-green-500"}
                  ${fullWidth ? "w-full" : "w-auto"}
                  ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-5 h-5 animate-spin" />}
      {children}
    </button>
  );
}
