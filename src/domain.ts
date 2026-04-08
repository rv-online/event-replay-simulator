export interface EventRecord {
  stream: string | number;
  offset: string | number;
  lagSeconds: string | number;
  status: string | number;
}

export class EventReplaySimulatorStore {
  private items: EventRecord[] = [];

  seed(records: EventRecord[]): void {
    this.items = [...records];
  }

  list(): EventRecord[] {
    return [...this.items];
  }

  summary(): { total: number; states: Record<string, number> } {
    const states: Record<string, number> = {};
    for (const item of this.items) {
      const key = String((item as Record<string, unknown>).status ?? "unknown");
      states[key] = (states[key] ?? 0) + 1;
    }
    return { total: this.items.length, states };
  }
}

export const seedEventReplaySimulator: EventRecord[] = [
  {"stream": "orders", "offset": 1044, "lagSeconds": 0, "status": "processed"},
  {"stream": "payments", "offset": 2041, "lagSeconds": 14, "status": "replaying"},
  {"stream": "identity", "offset": 431, "lagSeconds": 2, "status": "processed"}
];
