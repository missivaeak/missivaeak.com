import { PropsWithChildren } from "react";

type Props = PropsWithChildren & {
  className: string;
  gridRow: string;
  gridColumn: string;
};

export default function TextBox({
  children,
  className,
  gridRow,
  gridColumn,
}: Props) {
  return (
    <div
      className={className}
      style={{ gridRowStart: gridRow, gridColumnStart: gridColumn }}
    >
      {children}
    </div>
  );
}
