// Generated TypeScript definitions for Clank WASM module.
export interface ClankBufferHandle {
  readonly ptr: number;
  readonly len: number;
  free(): void;
}

export interface ClankImports extends WebAssembly.Imports {
  "paradise_host": {
    host_transport_call(reqPtr: number, reqLen: number, cbId: number): number;
    host_transport_emit(evPtr: number, evLen: number): number;
    host_storage_call(reqPtr: number, reqLen: number, cbId: number): number;
    host_net_call(reqPtr: number, reqLen: number, cbId: number): number;
    host_timer_set(ms: number, cbId: number): number;
    host_timer_clear(timerId: number): number;
    host_now_ms(): bigint;
  };
}

export interface ClankWasmInstance {
  readonly instance: WebAssembly.Instance;
  readonly exports: WebAssembly.Exports;
  readonly memory: WebAssembly.Memory;
  alloc(byteLength: number): number;
  free(ptr: number, byteLength: number): void;
  u8View(ptr: number, len: number): Uint8Array;
  i32View(ptr: number, len: number): Int32Array;
  u32View(ptr: number, len: number): Uint32Array;
  f32View(ptr: number, len: number): Float32Array;
  f64View(ptr: number, len: number): Float64Array;
  writeBytes(bytes: Uint8Array | ArrayLike<number>): ClankBufferHandle;
  readBytes(ptr: number, len: number): Uint8Array;
  writeString(str: string): ClankBufferHandle;
  readString(ptr: number, len: number): string;
  withBytes<T>(bytes: Uint8Array | ArrayLike<number>, fn: (ptr: number, len: number) => T): T;
  withString<T>(str: string, fn: (ptr: number, len: number) => T): T;
  cleanup(): void;
  liveBytes(): bigint;
  fbipReuses(): bigint;
  engineAlloc(n: number): number;
  engine_alloc(n: number): number;
  engineFree(ptr: number, n: number): void;
  engine_free(ptr: number, n: number): void;
  engineOutPtr(): number;
  engine_out_ptr(): number;
  engineOutLen(): number;
  engine_out_len(): number;
  engineOutReset(): void;
  engine_out_reset(): void;
  engineInit(): number;
  engine_init(): number;
  engineHandle(reqPtr: number, reqLen: number): number;
  engine_handle(reqPtr: number, reqLen: number): number;
  engineOnHostEvent(evPtr: number, evLen: number): number;
  engine_on_host_event(evPtr: number, evLen: number): number;
  engineDispose(): number;
  engine_dispose(): number;
}

export type WasmSource = string | URL | Response | ArrayBuffer | ArrayBufferView;
export function instantiate(input?: WasmSource, imports?: ClankImports): Promise<ClankWasmInstance>;
