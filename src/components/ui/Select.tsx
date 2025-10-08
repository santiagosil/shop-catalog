import {useProductsStore} from "../../stores/products.store";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select = (props: SelectProps) => {
  const getCategories = useProductsStore((store) => store.getCategories);

  return (
    <select className="rounded-lg py-2 capitalize shadow-lg focus:outline-none" {...props}>
      <option value={""}>All Categories</option>
      {getCategories().map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
};
