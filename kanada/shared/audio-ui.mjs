import {createAudioToolbar} from "./components.mjs?v=step-02-audio-hardening-20261205";

// Controls delegate stopping and phrase playback to the controller supplied by each lesson.
export function mountAudioToolbar({container, controller, initialRate = "0.8", onRateChange = () => {}, onStop, doc = document}) {
  return createAudioToolbar({
    container,
    initialRate,
    onRateChange,
    onStop: onStop || (() => controller?.stop?.()),
    doc
  });
}
