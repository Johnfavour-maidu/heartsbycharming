// Teens in Focus 2025 testimonial videos, hosted in the HBC Google Drive folder "TEENS IN FOCUS".
// Each `id` is the Drive file ID. The files must stay shared as "Anyone with the link" to play on the site.

export type Video = {
  id: string;
  who: string;
  context: string;
  duration: string;
  orientation: "portrait" | "landscape";
};

/** Stories page: "Hear it from the teens". */
export const teenVideos: Video[] = [
  { id: "1ezHkiRXA5ksE9EDEywtFlzlFMC37zqX_", who: "Onyeka & Favour Amos", context: "Participants, Teens in Focus 2025", duration: "0:53", orientation: "portrait" },
  { id: "11c2PSUkwE8rthdhQhVApChe_R8dqaPTo", who: "Stephnie Osarenren", context: "Participant, Teens in Focus 2025", duration: "1:43", orientation: "portrait" },
  { id: "13WUwSySRsF0MX8406kbluqpAS2ZGcHpI", who: "Teens in Focus participant", context: "Teens in Focus 2025", duration: "1:25", orientation: "portrait" },
  { id: "13T1xqAKzWrsaWAKc9A2dAnREaTctsxZz", who: "Teens in Focus participant", context: "Teens in Focus 2025", duration: "1:10", orientation: "portrait" },
  { id: "1PDuN6Btj5XNSVxHZGfmyLuWpCNLIVt4B", who: "Teens in Focus participant", context: "Teens in Focus 2025", duration: "1:32", orientation: "portrait" },
];

/** Stories page, supporters & partners section. */
export const supporterVideos: Video[] = [
  { id: "17aDLqNvbfIB-Kkxdc1RnkpSKU2cdDocT", who: "Truth Bakare", context: "Facilitator, Teens in Focus 2025", duration: "0:40", orientation: "portrait" },
];

/** Teens in Focus programme page: event highlight reel. */
export const tifHighlight: Video = {
  id: "11loRjhFvjf2ImctVYxugkYFSGw5nr_Dv", who: "Teens in Focus 2025 highlights", context: "Maiden edition", duration: "2:22", orientation: "landscape",
};
