import { clearInlineStyle, toEnglish, wait } from "@/utils/utils";
import { Containers, Targets } from "../../Header";
import { Language } from "@/store/store";
import { Flip } from "gsap/Flip";
import gsap from 'gsap';

export default async function collapseHeader(targets: Targets, containers: Containers, options: { beat: number, paddingLeft: string, paddingRight: string, language: Language }) {
  let state: Flip.FlipState;
  
  // Normalise elements
  clearInlineStyle(Object.values(targets))
  clearInlineStyle(Object.values(containers))
  
  const {
    whiteSolidLine,
    whiteGradientLine,
    redSolidLine,
    redGradientLine,
    titleName,
    titleTitle,
    titlePortfolio,
    titleRoute
  } = targets;
  const { leftTitle, rightTitle } =
    containers;

  /**
   * Step one of animation.
   * Collapses gradient lines toward center.
   */
  state = Flip.getState(Object.values(targets));

  redGradientLine.style.width = "0%";
  whiteGradientLine.style.width = "0%";

  Flip.from(state, { absolute: true });

  await wait(options.beat);

  /**
   * Step two of animation.
   * Collapses solid lines.
   * Decrease portfolio title size.
   */
  state = Flip.getState(Object.values(targets), { props: "fontSize" });

  // Collapse solid lines
  redSolidLine.style.height = "0%";
  whiteSolidLine.style.height = "0%";

  // Decrease portfolio title size
  titlePortfolio.style.fontSize = "2.1rem";
  titlePortfolio.style.alignSelf = "end";

  // Keep name title at the same position
  containers.leftTitle.style.justifyContent = "start";

  // Scroll out title title
  gsap.to(titleTitle, { xPercent: 100 });
  titleTitle.style.display = "none";

  // Move hidden gradient lines to their new positions
  // in preparation for next step
  containers.leftTitleContainer.appendChild(redGradientLine);
  redGradientLine.style.bottom = "auto";
  redGradientLine.style.left = "auto";
  redGradientLine.style.top = "0";
  redGradientLine.style.right = "0";
  containers.rightTitleContainer.appendChild(whiteGradientLine);
  whiteGradientLine.style.top = "auto";
  whiteGradientLine.style.right = "auto";
  whiteGradientLine.style.bottom = "0";
  whiteGradientLine.style.left = "0";

  Flip.from(state, {
    absolute: true,
  });

  await wait(options.beat);

  /**
   * Step three of animation.
   * Expand gradient lines.
   * Relocate portfolio title.
   */
  const primaryColour = getComputedStyle(titleName).color;
  const localisedRouteTitle = options.language === "en" ? "Projects" : "Projekt";

  titleRoute.innerText = localisedRouteTitle;

  state = Flip.getState(Object.values(targets), {
    props: "paddingRight,paddingLeft",
  });

  // Move portfolio title
  leftTitle.style.overflow = "visible";
  // leftTitle.style.justifyContent = 'center';
  leftTitle.appendChild(titlePortfolio);

  // Reposition titles to the left
  titleName.style.alignSelf = "start";
  titlePortfolio.style.alignSelf = "start";
  titleName.style.paddingRight = "0";
  titleName.style.paddingLeft = `calc(${options.paddingLeft} * 1.2)`;
  titlePortfolio.style.paddingLeft = `calc(${options.paddingLeft} * 1.2)`;
  titlePortfolio.style.textDecoration = "underline";
  titlePortfolio.style.cursor = "pointer";
  rightTitle.style.justifyContent = "end";

  // Invert and expand gradient lines
  redGradientLine.style.background = `linear-gradient(90deg, ${primaryColour} 0%, #0000 100%)`;
  whiteGradientLine.style.background =
    "linear-gradient(270deg, #fff 0%, #0000 100%)";
  redGradientLine.style.width = "100%";
  whiteGradientLine.style.width = "100%";

  // Move hidden solid line to their new positions
  // in preparation for next step
  containers.leftTitleContainer.appendChild(redSolidLine);
  redSolidLine.style.bottom = "auto";
  redSolidLine.style.top = "0";
  containers.rightTitleContainer.appendChild(whiteSolidLine);
  whiteSolidLine.style.top = "auto";
  whiteSolidLine.style.bottom = "0";

  // Scroll route title out
  titleRoute.style.right = "0%";

  Flip.from(state, {
    absolute: true
  });

  await wait(options.beat);

  /**
   * Step four of animation.
   * Expands gradient lines.
   */
  state = Flip.getState(Object.values(targets));

  // Expand solid lines
  targets.redSolidLine.style.height = "100%";
  targets.whiteSolidLine.style.height = "100%";

  Flip.from(state, { absolute: true });
}