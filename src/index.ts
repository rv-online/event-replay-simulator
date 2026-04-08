import { EventReplaySimulatorStore, seedEventReplaySimulator } from "./domain.js";

const store = new EventReplaySimulatorStore();
store.seed(seedEventReplaySimulator);
console.log(JSON.stringify(store.summary(), null, 2));
