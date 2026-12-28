import { truck } from "./projectDiagrams";
import { PatternFigure } from "./lesson/coffeeFigures";
import { ColorFigure } from "./lesson/fixmyfeedFigures";
import { RingFigure } from "./lesson/capsureFigures";
import { WindowFigure } from "./lesson/videoFigures";
import { RecomputeFigure } from "./lesson/needleFigures";

export const projects = [
  {
    title: "LoadPilot",
    category: "Spatial rendering",
    result: "1st of 60 teams at the Samsara hackathon",
    summary:
      "LoadPilot reads a freight manifest with AI and plans where to place each item in a truck. The layout has to fit the cargo while keeping weight and balance within limits.",
    name: "LoadPilot",
    page: "loadpilot",
    short: "Load",
    label: "Cargo placement",
    kind: "Illustrative demo",
    initial: 14,
    max: 18,
    action: "Load cargo",
    draw: truck,
  },
  {
    title: "Fast LLM Decoding in Needle",
    category: "GPU systems",
    result: "48× faster steps from the cache alone",
    summary:
      "Our team of three added a KV cache and custom CUDA attention kernels to Needle. In our attention benchmark, it edged past vLLM and SGLang at batch size 8.",
    name: "Needle",
    page: "needle",
    short: "LLM",
    Animation: RecomputeFigure,
  },
  {
    title: "CapSure",
    category: "Wearable hardware",
    result: "Saves the last 60 seconds with one press",
    summary:
      "Our team of three built a camera into a baseball cap for pool players. It is always holding the last minute, so you can keep a shot after you’ve made it.",
    name: "CapSure",
    page: "capsure",
    short: "Cap",
    Animation: RingFigure,
  },
  {
    title: "Memory for Streaming Video QA",
    category: "Video understanding",
    result: "54.0% → 60.3% past-event accuracy",
    summary:
      "Our team of five compared four ways to remember earlier events in a video. Pairing an event log with key frames improved recall without additional training.",
    name: "Video QA",
    short: "Video",
    page: "video-qa",
    Animation: WindowFigure,
  },
  {
    title: "Coffee",
    category: "OS prefetching with sequence models",
    result: "Learns the memory patterns simple rules miss",
    summary:
      "Can a model predict what memory a program will need next? Coffee uses LSTMs and attention to fetch it early, before the program has to stop and wait.",
    name: "Coffee",
    page: "coffee",
    short: "OS",
    Animation: PatternFigure,
  },
  {
    title: "FixMyFeed",
    category: "Chrome extension",
    result: "YHack finalist",
    summary:
      "Our Chrome extension checks each short video and skips the ones you don’t want. The more you watch, the more color drains out of the page.",
    name: "FixMyFeed",
    page: "fixmyfeed",
    short: "Feed",
    Animation: ColorFigure,
  },
];
