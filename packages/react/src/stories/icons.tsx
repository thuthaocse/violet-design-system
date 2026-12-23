/** Story-only icons, drawn inline so stories need no icon package. */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const PlusIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M12 5v14M5 12h14" /></svg>;
export const ArrowIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M5 12h14M12 5l7 7-7 7" /></svg>;
export const UploadIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" /></svg>;
export const SearchIcon = <svg viewBox="0 0 24 24" {...stroke}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>;
export const CloseIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M18 6 6 18M6 6l12 12" /></svg>;
export const CopyIcon = <svg viewBox="0 0 24 24" {...stroke}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;
export const PencilIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z" /></svg>;
export const TrashIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>;
export const MoreIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M5 12h.01M12 12h.01M19 12h.01" /></svg>;
export const InfoIcon = <svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>;
export const PaletteIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22z" /><path d="M7.5 10.5h.01M12 7.5h.01M16.5 10.5h.01" /></svg>;
export const SunIcon = <svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
export const MoonIcon = <svg viewBox="0 0 24 24" {...stroke}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;
