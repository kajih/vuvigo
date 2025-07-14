// objectIcons.ts
import ServerIcon from '../assets/computer-hardware-interface-svgrepo-com.svg'
import RouterIcon from '../assets/computer-pc-svgrepo-com.svg'
import LaptopIcon from '../assets/cpu-processor-hardware-chip-microchip-svgrepo-com.svg'
import Icon1 from '../assets/hackaday-svgrepo-com.svg'
import Icon2 from '../assets/hardware-chip-sharp-svgrepo-com.svg'
import Icon3 from '../assets/server-servers-svgrepo-com.svg'

export const ObjectIcons = {
  Server: ServerIcon,
  Router: RouterIcon,
  Laptop: LaptopIcon,
  Icon1: Icon1,
  Icon2: Icon2,
  Icon3: Icon3,
} as const

// This extracts the keys as a union type: 'Server' | 'Router' | ...
export type ObjectTypeName = keyof typeof ObjectIcons
