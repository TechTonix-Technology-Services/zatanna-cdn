export interface Visitor { id?: string; type?: string }
export interface Options {
  sdkKey: string
  visitor?: Visitor
  pollMs?: number
  dom?: boolean
  endpoint?: string
  publishableKey?: string
  editorOrigin?: string
}
export interface Client {
  ready: Promise<boolean>
  refresh(): Promise<boolean>
  identify(visitor: Visitor): void
  isEnabled(key: string, fallback?: boolean, visitor?: Visitor): boolean
  subscribe(callback: () => void): () => void
  destroy(): void
}
export function init(options: Options): Client
export function evaluate(flags: Array<{key:string;on:boolean;audience:string;rollout:number}>, key: string, visitor?: Visitor, fallback?: boolean): boolean
