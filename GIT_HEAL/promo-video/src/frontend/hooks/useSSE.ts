type SSECallback = (event: string, data: any) => void;

export function useGlobalSSE(_onEvent: SSECallback): void {
  // Deterministic video mode: no live EventSource needed
}

export function useRunSSE(_runId: string | undefined, _onEvent: SSECallback): void {
  // Deterministic video mode: no live EventSource needed
}
