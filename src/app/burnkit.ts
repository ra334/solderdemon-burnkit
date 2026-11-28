import type { StaticImageData } from "next/image";
import apple from "../../public/platforms/apple.png";
import linux from "../../public/platforms/linux.png";
import windows from "../../public/platforms/windows.png";

export const repository = "https://github.com/solderdemon/BurnKit";
export const releases = `${repository}/releases`;

type Platform = {
  name: string;
  image: StaticImageData;
  status: string;
  asset?: string;
};

export const platforms: Platform[] = [
  { name: "macOS", image: apple, status: "First release, in preparation" },
  { name: "Windows", image: windows, status: "Planned" },
  { name: "Linux", image: linux, status: "Planned" },
];

/** Mirrors the Status section of the BurnKit README. */
export const support = [
  {
    level: "Confirmed on hardware",
    tone: "confirmed",
    note: "Run on a physical T48, firmware 00.1.39.",
    parts: ["SST39SF040 (DIP-32): read, erase, program, verify", "AS6C4008: SRAM test"],
  },
  {
    level: "Enabled, not yet confirmed",
    tone: "enabled",
    note: "Read twice and compare first. Write only to a chip you can afford to lose.",
    parts: ["8-bit parallel and SPI flash", "EPROM and EEPROM", "ATF PLD profiles", "AS6C62256 and AS6C6264 SRAM tests", "Logic IC tests", "Contact check, Stable Read, and programmer self-test"],
  },
  {
    level: "Not available yet",
    tone: "missing",
    note: "BurnKit shows why a chip or operation cannot run.",
    parts: ["Microcontrollers", "NAND flash and eMMC", "16-bit memories", "Other PLDs", "Writing chips with write protection or without electrical erase", "Programmers other than the T48"],
  },
];
