import {
  CSSProperties,
  JSX,
  PropsWithChildren,
  RefObject,
  useMemo,
  useRef,
} from "react";
import { CSSTransition } from "react-transition-group";

export type ScrollableSignal =
  | "in-left"
  | "out-left"
  | "in-right"
  | "out-right"
  | "unmounted";
export type ScrollableElementProps = {
  ref: RefObject<HTMLDivElement | null>;
  style: CSSProperties;
};
export type ScrollableElement = (props: ScrollableElementProps) => JSX.Element;

type Props = {
  signal: ScrollableSignal;
  component: ScrollableElement;
};

export default function Scrollable({
  component,
  signal,
}: PropsWithChildren<Props>) {
  const mounted = useMemo(() => {
    return ["in-left", "in-right"].includes(signal);
  }, [signal]);
  const direction = useMemo(() => signal.split("-")[1], [signal]);
  const nodeRef = useRef<HTMLDivElement>(null);
  const Component = component;
  const order = useMemo(() => {
    if (["in-right", "out-right"].includes(signal)) {
      return 2;
    }

    return 1;
  }, [signal]);

  if (signal === "unmounted") {
    console.log("unmounted");
    return (
      <CSSTransition
        nodeRef={nodeRef}
        in={false}
        timeout={0}
        classNames=""
        mountOnEnter={true}
        unmountOnExit={true}
        exit={false}
        enter={false}
      >
        <Component ref={nodeRef} style={{ order: 3 }} />
      </CSSTransition>
    );
  }

  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={mounted}
      timeout={300}
      classNames={`scroll-${direction}`}
      mountOnEnter={true}
      unmountOnExit={true}
    >
      <Component ref={nodeRef} style={{ order }} />
    </CSSTransition>
  );
}
