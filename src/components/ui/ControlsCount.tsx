import {Minus, Plus} from "lucide-react";

interface ControlsCountProps {
  value: number;
  onSetValue: (value: number) => void;
  onDecrement: () => void;
  onIncrement: () => void;
}

export const ControlsCount = ({
  value,
  onSetValue,
  onDecrement,
  onIncrement,
}: ControlsCountProps) => {
  return (
    <div className="flex items-center justify-center border border-gray-300">
      <button
        className="h-full cursor-pointer transition-colors hover:bg-transparent active:bg-gray-300 disabled:cursor-default disabled:opacity-50 disabled:active:bg-transparent"
        disabled={value <= 1}
        onClick={onDecrement}
      >
        <Minus />
      </button>
      <input
        className="size-10 w-12 appearance-none border-x border-gray-300 text-center focus:outline-none"
        min={0}
        value={value}
        onChange={(e) => onSetValue(Number(e.target.value))}
      />
      <button
        className="h-full cursor-pointer transition-colors hover:bg-gray-200 active:bg-gray-300 disabled:cursor-default disabled:opacity-50 disabled:hover:bg-transparent"
        onClick={onIncrement}
      >
        <Plus />
      </button>
    </div>
  );
};
