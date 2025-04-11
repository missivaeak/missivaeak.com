import { clearInlineStyle } from "@/utils/utils";
import { Containers, Targets } from "../../Header";

export default function setupUncollapseHeader(
  targets: Targets,
  containers: Containers,
  options: { paddingLeft: string; paddingRight: string }
) {
  clearInlineStyle(Object.values(targets));
  clearInlineStyle(Object.values(containers));

  const {
    whiteSolidLine,
    whiteGradientLine,
    redSolidLine,
    redGradientLine,
    titleName,
    titleTitle,
    titlePortfolio,
    titleRoute,
  } = targets;
  const { rightTitle } = containers;

  // Set solid lines position
  redSolidLine.style.bottom = "auto";
  redSolidLine.style.top = "0";
  whiteSolidLine.style.bottom = "0";
  whiteSolidLine.style.top = "auto";

  // Set gradient lines
  redGradientLine.style.bottom = "auto";
  redGradientLine.style.top = "0";
  redGradientLine.style.right = "0";
  redGradientLine.style.left = "auto";
  whiteGradientLine.style.bottom = "0";
  whiteGradientLine.style.top = "auto";
  whiteGradientLine.style.right = "auto";
  whiteGradientLine.style.left = "0";

  // Set title title text
  titleTitle.style.display = "none";
  titleTitle.style.position = "absolute";
  titleTitle.style.right = "-100%";

  // Set name title text
  titleName.style.alignSelf = "start";
  titleName.style.paddingRight = "0";
  titleName.style.paddingLeft = `calc(${options.paddingLeft} * 1.2)`;

  // Set portfolio title text
  titlePortfolio.style.paddingLeft = `calc(${options.paddingLeft} * 1.2)`;
  titlePortfolio.style.alignSelf = "start";
  titlePortfolio.style.fontSize = "2.1rem";
  titlePortfolio.style.textDecoration = "underline";
  titlePortfolio.style.cursor = "pointer";

  // Set title container to keep route title to the right
  rightTitle.style.justifyContent = "end";

  // Set route title to the right
  titleRoute.style.right = "0%";
}