import {cnBase, tv} from "tailwind-variants";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children?: React.ReactNode;
  className?: string;
}

export const Button = ({variant, children, className, ...props}: ButtonProps) => {
  const button = tv({
    base: "rounded-lg shadow-lg flex gap-2 px-4 py-2 cursor-pointer transition-colors flex items-center justify-center",
    variants: {
      variant: {
        primary: "bg-blue-500 hover:bg-blue-600/90 text-white active:bg-blue-600",
        secondary: "bg-gray-200 hover:bg-gray-300/80 active:bg-gray-300",
      },
    },
    defaultVariants: {variant: "primary"},
  });

  return (
    <button {...props} className={cnBase(button({variant}), className)}>
      {children}
    </button>
  );
};
