import { PropsWithChildren, RefObject } from "react";
import { CSSTransition } from "react-transition-group";

type Props = {
  ref: RefObject<any>;
  mounted: boolean;
  direction: "left" | "right";
};

export default function Scrollable({
  direction,
  children,
  ref,
  mounted,
}: PropsWithChildren<Props>) {
  return (
    <CSSTransition
      ref={ref}
      in={mounted}
      timeout={200}
      classNames={`scroll-${direction}`}
    >
      {children}
    </CSSTransition>
  );
}
