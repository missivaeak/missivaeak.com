import { Language } from "@/store/store";
import { Targets } from "../../Header";
import { toEnglish, toSwedish, wait } from '@/utils/utils';
import { Flip } from 'gsap/Flip';

export default async function swapRouteTitle(targets: Targets, toName: string, options: { beat: number }) {
    let state: Flip.FlipState;
    const {
      titleRoute
    } = targets;
  
    /**
     * Step one of animation.
     * Scroll out route title
     */
    state = Flip.getState(Object.values(targets));
  
    titleRoute.style.right = "-100%";
  
    Flip.from(state, { absolute: true });
  
    await wait(options.beat);

    /**
     * Step two
     * Set new title
     */

    titleRoute.innerText = toName;

    /**
     * Step three
     * Scroll in new title
     */
    state = Flip.getState(Object.values(targets));
  
    titleRoute.style.right = "0%";
  
    Flip.from(state, { absolute: true });
  
    await wait(options.beat);
}