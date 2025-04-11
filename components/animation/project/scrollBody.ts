import { AnimationDispatch } from "@/app/projects/page";
import { clearInlineStyle, wait } from "@/utils/utils";
import { Flip } from "gsap/Flip";

async function scroll(element: HTMLDivElement, duration: number, start: string, end: string) {
  element.style.transform = start;

  const state = Flip.getState(element);

  element.style.transform = end;

  Flip.from(state, {duration})

  await wait(duration);
}

export default async function scrollBody(dispatch: AnimationDispatch, body: HTMLDivElement) {
  const next = dispatch.next.ref.current;
  const current = dispatch.current.ref.current;
  const duration = 10;
  
  if (!next || !current) return;

  // clearInlineStyle([current]);
  // next.style.display = "flex";

  clearInlineStyle([next, current]);
  body.style.width = "180%";
  body.style.transform = "translateX(0%)";
  current.style.display = "flex";
  next.style.display = "flex";
  

  const state = Flip.getState([body, current, next]);

  body.style.transform = "translateX(-100%)";

  Flip.from(state, {duration, absolute: true})
  await wait(duration);

  clearInlineStyle([body, current, next]);
  next.style.display = "flex";
  
  // for (const child of Array.from(body.children)) child.remove();

  // body.appendChild(current);
  // body.appendChild(next);

  // switch (dispatch.from) {
  //   case "left": {
  //     await Promise.all([
  //       scroll(next, duration, "-200%", "-100%"),
  //       scroll(current, duration, "0%", "100%")
  //     ]);
  //   }
  //   case "right": {
  //     await Promise.all([
  //       scroll(next, duration, "0%", "-100%"),
  //       scroll(current, duration, "0%", "-100%")
  //     ])
  //   }
  // }

  // clearInlineStyle([body, current, next]);
  // current.remove();
}