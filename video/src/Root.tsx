import { Composition } from "remotion";
import { Film, FILM_FRAMES } from "./Film";

// Two versions of the same 60-second film:
//   CherieFilm          1920x1080, for YouTube, the website, presentations
//   CherieFilmVertical  1080x1920, for Instagram Reels and Stories
export const Root = () => (
  <>
    <Composition id="CherieFilm" component={Film} durationInFrames={FILM_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CherieFilmVertical" component={Film} durationInFrames={FILM_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
