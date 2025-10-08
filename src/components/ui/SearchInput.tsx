import {Search} from "lucide-react";

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const SearchInput = ({className, ...props}: SearchInputProps) => {
  return (
    <label className={`flex gap-2 rounded-lg p-2 shadow-lg ${className}`}>
      <Search />

      <input {...props} className="w-full focus:outline-none" placeholder="Search products" />
    </label>
  );
};
