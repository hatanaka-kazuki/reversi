import { choose } from "../features/game/ai";
self.onmessage = (e) => self.postMessage(choose(e.data));
