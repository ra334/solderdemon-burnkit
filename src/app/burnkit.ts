import type { StaticImageData } from "next/image";
import apple from "../../public/platforms/apple.png";
import linux from "../../public/platforms/linux.png";
import windows from "../../public/platforms/windows.png";

export const repository = "https://github.com/solderdemon/BurnKit";
export const supportEmail = "solderdemon.official@gmail.com";
export const releases = `${repository}/releases`;

/** The release the download buttons point to. */
export const version = "0.1.0";
export const release = `${releases}/tag/v${version}`;
export const assetUrl = (file: string) => `${releases}/download/v${version}/BurnKit_${version}_${file}`;

type Platform = {
  name: string;
  image: StaticImageData;
  /** Downloaded by the main button. */
  file: string;
  note?: string;
  others?: { label: string; file: string }[];
};

/** The ARM64 AppImage is only on the release page. */
export const platforms: Platform[] = [
  { name: "macOS", image: apple, file: "macos_universal.dmg", note: "Apple Silicon + Intel" },
  { name: "Windows", image: windows, file: "windows_x64-setup.exe", others: [{ label: "ARM64", file: "windows_arm64-setup.exe" }] },
  {
    name: "Linux",
    image: linux,
    file: "linux_amd64.deb",
    others: [
      { label: "ARM64", file: "linux_arm64.deb" },
      { label: "AppImage", file: "linux_amd64.AppImage" },
    ],
  },
];

type Compatibility = { chips: string; read?: number; program?: number; test?: number; examples: string };

/** Entries in the T48 catalog, package variants included, by the operations BurnKit allows (v0.1.0). */
export const compatibility: Compatibility[] = [
  { chips: "NOR flash", read: 6366, program: 4499, examples: "SST39SF, AT49BV, MX29, S29" },
  { chips: "SPI flash, EEPROM", read: 5291, program: 94, examples: "W25Q, MX25, GD25, M95" },
  { chips: "I²C, Microwire EEPROM", read: 4567, program: 2076, examples: "AT24C, 24LC, 93LC, M93C" },
  { chips: "EPROM, parallel EEPROM", read: 1451, program: 230, examples: "27C, AT28, NM27" },
  { chips: "Microcontrollers", read: 1763, examples: "PIC16, PIC18, ATMEGA, 87C51" },
  { chips: "PLD", read: 116, program: 116, examples: "ATF16V8, ATF22V10, GAL16V8" },
  { chips: "NVRAM, FRAM", read: 84, examples: "DS12, M48, BQ40, FM1" },
  { chips: "SRAM", test: 18, examples: "AS6C4008, AS6C62256, AS6C6264" },
  { chips: "Logic ICs", test: 319, examples: "74xx, 40xx, 45xx" },
];
