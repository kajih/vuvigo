// objectIcons.ts

/*
import ServerIcon from '../assets/keyb.svg'
import RouterIcon from '../assets/pc.svg'
import LaptopIcon from '../assets/mcu.svg'
import Icon1 from '../assets/skull.svg'
import Icon2 from '../assets/chip.svg'
import Icon3 from '../assets/server.svg'
*/

/*
export const iconMap = {
  Server: ServerIcon,
  Router: RouterIcon,
  Laptop: LaptopIcon,
  Icon1: Icon1,
  Icon2: Icon2,
  Icon3: Icon3,
} as const

// This extracts the keys as a union type: 'Server' | 'Router' | ...
export type ComputerType = keyof typeof ObjectIcons
*/

export type ComputerType = "pc" | "chip" | "mcu" | "keyb" | "server" | "skull";

// Reactive list of computers
export type Computer = {
  id: number
  type: ComputerType
  name: string
  ip: string
  uptime: string
  online: boolean
}

export const iconMap: Record<ComputerType, string> = {
  chip: new URL("@/assets/chip.svg", import.meta.url).href,
  keyb: new URL("@/assets/keyb.svg", import.meta.url).href,
  mcu: new URL("@/assets/mcu.svg", import.meta.url).href,
  pc: new URL("@/assets/pc.svg", import.meta.url).href,
  server: new URL("@/assets/server.svg", import.meta.url).href,
  skull: new URL("@/assets/skull.svg", import.meta.url).href,
};
