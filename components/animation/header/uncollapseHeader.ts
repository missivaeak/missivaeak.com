import { wait } from "@/utils/utils";
import { Containers, Targets } from "../../Header";
import { Language } from "@/store/store";
import { Flip } from "gsap/Flip";

export default async function uncollapseHeader(targets: Targets, containers: Containers, options: { beat: number, paddingLeft: string, paddingRight: string, language: Language }) {
  let state: Flip.FlipState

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
  const { leftTitle, rightTitle, rightTitleContainer, leftTitleContainer } =
    containers;

  /**
   * Step one of animation.
   * Collapse collapse solid lines.
   */
  state = Flip.getState(Object.values(targets));

  redSolidLine.style.height = "0";
  whiteSolidLine.style.height = "0";

  Flip.from(state, { absolute: true });

  await wait(options.beat)

  /**
   * Step two of animation.
   * Collapse gradient lines.
   * Move portfolio and name titles.
   * Scroll out route title.
   */
  state = Flip.getState(Object.values(targets), {props: 'padding'});

  // Collapse gradients
  redGradientLine.style.width = '0%';
  whiteGradientLine.style.width = '0%';

  // Move portfolio title
  // leftTitle.style.overflow = 'visible';
  rightTitle.appendChild(titlePortfolio)
  rightTitle.style.justifyContent = "start";

  // Reposition titles to original positions
  titleName.style.alignSelf = 'end';
  titlePortfolio.style.alignSelf = 'end';
  titleName.style.paddingRight = options.paddingRight;
  titleName.style.paddingLeft = '0';
  titlePortfolio.style.paddingLeft = options.paddingLeft;

  // Revert portfolio title style
  titlePortfolio.style.textDecoration = "";
  titlePortfolio.style.cursor = "";

  // Scroll out route title
  titleRoute.style.right = "-100%";

  Flip.from(state, {
    absolute: true
  });

  await wait(options.beat);
  
  // Clear route title
  titleRoute.innerText = "";

  /**
   * Set up before step three
   */
  // Move hidden solid line to their new positions
  rightTitleContainer.appendChild(redSolidLine)
  redSolidLine.style.bottom = '0';
  redSolidLine.style.top = 'auto';
  leftTitleContainer.appendChild(whiteSolidLine)
  whiteSolidLine.style.top = '0';
  whiteSolidLine.style.bottom = 'auto';
  // Move title title outside container
  titleTitle.style.display = "inline";
  titleTitle.style.position = "absolute";
  titleTitle.style.right = "-100%";
  titleTitle.style.bottom = "0%";
  // Set container to hide overflow
  leftTitle.style.overflow = 'hidden';
  // Keep name title at the same position
  leftTitle.style.justifyContent = 'start';

  /**
   * Step three of animation.
   * Expand solid lines.
   * Increase portfolio title font size.
   * Scroll in title title.
   */
  state = Flip.getState(Object.values(targets), {props: 'fontSize'})

  // Expand solid lines
  redSolidLine.style.height = "100%";
  whiteSolidLine.style.height = "100%";

  // Decrease portfolio title size
  titlePortfolio.style.fontSize = "5.32rem";
  titlePortfolio.style.alignSelf = "center";

  // Keep name title at the same position
  leftTitle.style.justifyContent = 'start';

  // Scroll in title title
  titleTitle.style.position = "relative";
  titleTitle.style.right = "0";

  // Move hidden gradient lines to their new positions
  // in preparation for next step
  rightTitleContainer.appendChild(redGradientLine)
  redGradientLine.style.bottom = '0';
  redGradientLine.style.left = '0';
  redGradientLine.style.top = 'auto';
  redGradientLine.style.right = 'auto';
  leftTitleContainer.appendChild(whiteGradientLine)
  whiteGradientLine.style.top = '0';
  whiteGradientLine.style.right = '0';
  whiteGradientLine.style.bottom = 'auto';
  whiteGradientLine.style.left = 'auto';

  Flip.from(state, {
    absolute: true
  });

  await wait(options.beat);

  /**
   * Step one of animation.
   * Expands gradient lines.
   */
  state = Flip.getState(Object.values(targets))

  redGradientLine.style.width = "100%";
  whiteGradientLine.style.width = "100%";

  Flip.from(state, {
    absolute: true
  });
}