import { FC, JSX, PropsWithChildren } from "react";

type Props = {
  label: string;
  action: () => void;
  className?: HTMLElement["className"];
  icon?: JSX.Element;
};

export default function CallToAction({
  className,
  label,
  icon,
  action,
}: PropsWithChildren<Props>) {
  return (
    <button
      onClick={action}
      className={`call-to-action${className ? ` ${className}` : ""}`}
    >
      <span>{label}</span>
      {icon}
    </button>
  );
}
