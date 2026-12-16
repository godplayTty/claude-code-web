// SEMEN4ik · Грань and Монолит. Embedded locally so no icon request leaves the panel.
import { forwardRef, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
export type { LucideIcon } from 'lucide-react';

function symbol(name: string, edge: ReactNode, selected?: ReactNode): LucideIcon {
  const Glyph = forwardRef<SVGSVGElement, React.ComponentPropsWithoutRef<LucideIcon>>(
    ({ size = 20, color = 'currentColor', strokeWidth, absoluteStrokeWidth, ...props }, ref) => (
      <svg ref={ref} viewBox="0 0 24 24" fill="none" width={size} height={size} color={color}
        aria-hidden={props['aria-label'] ? undefined : true} data-glyph={name} {...props}>
        {selected ? <><g className="glyph-edge">{edge}</g><g className="glyph-solid">{selected}</g></> : edge}
      </svg>
    ),
  );
  Glyph.displayName = name;
  return Glyph;
}

/** Shared pulse control for the workspace and its panels. */
export const Activity = symbol('pulse', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 11V7L6 4H9L12 7L15 4H18L21 7V11M6 15L11 20H13L18 15"/><path stroke="currentColor" d="M2.5 12H8L10 9H11L13 15H14L16 12H21.5"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M1.5 11V6.5L5 3H9L12 6L15 3H19L22.5 6.5V10.5H16L14 12.5L11.5 7.5H9.5L7 11Z M2 13.5H8L10.5 11L13 16H15L18 13H22L13.5 21.5H10Z"/></>);
export const ActivityIcon = Activity;

/** Shared error control for the workspace and its panels. */
export const AlertCircle = symbol('error', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M8 3H16L21 8V16L16 21H8L3 16V8Z"/><path stroke="currentColor" d="M8 8L16 16M8 16L16 8"/></g></>);

/** Shared warning control for the workspace and its panels. */
export const AlertTriangle = symbol('warning', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M11 3H13L21 17V20H3V17Z"/><path stroke="currentColor" d="M12 8V13.5M12 15.5V17.5"/></g></>);

/** Shared archive control for the workspace and its panels. */
export const Archive = symbol('archive', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 5L5 3H21V9H3Z M5 9V21H16L19 18V9"/><path stroke="currentColor" d="M9 13H15"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M2 5L5 2H22V8H2Z M4 10H20V19L17 22H4Z M9 13H15V15H9Z"/></>);

/** Shared arrow-down control for the workspace and its panels. */
export const ArrowDown = symbol('arrow-down', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M12 3V20"/><path stroke="currentColor" d="M3 12L12 21L21 12"/></g></>);
export const ArrowDownIcon = ArrowDown;

/** Shared download control for the workspace and its panels. */
export const ArrowDownToLine = symbol('download', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 15V21H18L21 18V15"/><path stroke="currentColor" d="M12 2V16M6 10L12 16L18 10"/></g></>);

/** Shared arrow-left control for the workspace and its panels. */
export const ArrowLeft = symbol('arrow-left', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M21 12H4"/><path stroke="currentColor" d="M12 3L3 12L12 21"/></g></>);

/** Shared arrow-right control for the workspace and its panels. */
export const ArrowRight = symbol('arrow-right', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 12H20"/><path stroke="currentColor" d="M12 3L21 12L12 21"/></g></>);

/** Shared exchange control for the workspace and its panels. */
export const ArrowRightLeft = symbol('exchange', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 8H21M16 3L21 8L16 13"/><path stroke="currentColor" d="M21 16H3 M8 11L3 16L8 21"/></g></>);

/** Shared arrow-up control for the workspace and its panels. */
export const ArrowUp = symbol('arrow-up', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M12 21V4"/><path stroke="currentColor" d="M3 12L12 3L21 12"/></g></>);
export const ArrowUpCircle = ArrowUp;

/** Shared sort control for the workspace and its panels. */
export const ArrowUpDown = symbol('sort', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4H14M3 9H12M3 14H10M3 19H8"/><path stroke="currentColor" d="M17 4V20M12.5 15.5L17 20L21.5 15.5"/></g></>);

/** Shared upload control for the workspace and its panels. */
export const ArrowUpFromLine = symbol('upload', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 15V21H18L21 18V15"/><path stroke="currentColor" d="M12 16V3M6 9L12 3L18 9"/></g></>);

/** Shared arrow-up-right control for the workspace and its panels. */
export const ArrowUpRight = symbol('arrow-up-right', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 20L20 4"/><path stroke="currentColor" d="M6 4H20V18"/></g></>);

/** Shared chart control for the workspace and its panels. */
export const BarChart3 = symbol('chart', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 21V14H7V21M17 21V6L21 2V21M2 21H22"/><path stroke="currentColor" d="M10 21V11L14 7V21"/></g></>);

/** Shared bell control for the workspace and its panels. */
export const Bell = symbol('bell', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 13V8L9 4H15L19 8V13L21 15V17H3V15Z M12 4V1.6"/><path stroke="currentColor" d="M9 20L10 21H14L15 20"/></g></>);

/** Shared robot control for the workspace and its panels. */
export const Bot = symbol('robot', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4.5 9L7 6.5H17L19.5 9V17L16.5 20H7.5L4.5 17Z M12 6.5V3M10 3H14M2.5 11V16M21.5 11V16M9 16.5H15"/><path stroke="currentColor" d="M9 10V13M15 10V13"/></g></>);

/** Shared braces control for the workspace and its panels. */
export const Braces = symbol('braces', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M10 3H7.5L5.5 5V9L2.5 12L5.5 15V19L7.5 21H10"/><path stroke="currentColor" d="M14 3H16.5L18.5 5V9L21.5 12L18.5 15V19L16.5 21H14"/></g></>);

/** Shared bug control for the workspace and its panels. */
export const Bug = symbol('bug', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M6.5 10L9.5 7H14.5L17.5 10V17L13.5 21H10.5L6.5 17Z M9.5 7V5L7 2.5 M14.5 7V5L17 2.5 M6.5 10L3 6.5 M17.5 10L21 6.5 M2.5 13.5H6.5 M17.5 13.5H21.5 M6.5 17L3 20.5 M17.5 17L21 20.5"/><path stroke="currentColor" d="M6.5 11H17.5 M12 11V21"/></g></>);

/** Shared calculator control for the workspace and its panels. */
export const Calculator = symbol('calculator', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4.5 5.5L7.5 2.5H19.5V18.5L16.5 21.5H4.5ZM4.5 9.5H19.5 M7.5 13.5H9.5 M11 13.5H13 M7.5 17.5H9.5 M11 17.5H13"/><path stroke="currentColor" d="M9 6H16M16 12.5V18.5"/></g></>);

/** Shared check control for the workspace and its panels. */
export const Check = symbol('check', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 12L9 18.5"/><path stroke="currentColor" d="M9 18.5L21.5 6"/></g></>);

/** Shared success control for the workspace and its panels. */
export const CheckCircle = symbol('success', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M21 11V16L16 21H8L3 16V8L8 3H16L18 5"/><path stroke="currentColor" d="M7 11L11 15L21 5"/></g></>);
export const CheckCircle2 = CheckCircle;
export const CheckSquare = Check;

/** Shared chevron-down control for the workspace and its panels. */
export const ChevronDown = symbol('chevron-down', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 7.5L12 16.5L12.5 16"/><path stroke="currentColor" d="M12 16.5L21 7.5"/></g></>);
export const ChevronDownIcon = ChevronDown;

/** Shared chevron-left control for the workspace and its panels. */
export const ChevronLeft = symbol('chevron-left', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M16.5 3L7.5 12L8 12.5"/><path stroke="currentColor" d="M7.5 12L16.5 21"/></g></>);

/** Shared chevron-right control for the workspace and its panels. */
export const ChevronRight = symbol('chevron-right', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7.5 3L16.5 12L16 12.5"/><path stroke="currentColor" d="M16.5 12L7.5 21"/></g></>);

/** Shared chevron-up control for the workspace and its panels. */
export const ChevronUp = symbol('chevron-up', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 16.5L12 7.5L12.5 8"/><path stroke="currentColor" d="M12 7.5L21 16.5"/></g></>);
export const ChevronUpIcon = ChevronUp;
export const CircleAlert = AlertCircle;
export const CircleCheck = CheckCircle;

/** Shared clipboard control for the workspace and its panels. */
export const Clipboard = symbol('clipboard', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M8 5H4V21H17L20 18V5H16M8 12H16M8 16H13"/><path stroke="currentColor" d="M8 3H16V7H8Z"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M3 4H7L9 2H15L17 4H21V18L17 22H3ZM8 5V7H16V5ZM7 11V13H17V11ZM7 16V18H14V16Z"/></>);
export const ClipboardCheck = Clipboard;

/** Shared list-check control for the workspace and its panels. */
export const ClipboardList = symbol('list-check', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M11 6H21M11 12H21M11 18H21"/><path stroke="currentColor" d="M2.5 5.5L4.5 7.5L8 4M2.5 11.5L4.5 13.5L8 10M2.5 17.5L4.5 19.5L8 16"/></g></>);

/** Shared clock control for the workspace and its panels. */
export const Clock = symbol('clock', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M8 3H16L21 8V16L16 21H8L3 16V8Z"/><path stroke="currentColor" d="M12 6V12L16 15"/></g></>);
export const Clock3 = Clock;

/** Shared cloud control for the workspace and its panels. */
export const Cloud = symbol('cloud', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M6 18.5L2.5 15V12L5.5 9H8L11.5 5.5H16L19 8.5V11L21.5 13.5V16L19 18.5Z"/><path stroke="currentColor" d="M9.5 13L13 9.5H16"/></g></>);

/** Shared cloud-download control for the workspace and its panels. */
export const CloudDownload = symbol('cloud-download', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7 18H5L3 16V12L6 9H8V7L11 4H15L18 7V10L21 13V16L19 18H17"/><path stroke="currentColor" d="M12 10V21M8 17L12 21L16 17"/></g></>);

/** Shared cloud-upload control for the workspace and its panels. */
export const CloudUpload = symbol('cloud-upload', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7 18H5L3 16V12L6 9H8V7L11 4H15L18 7V10L21 13V16L19 18H17"/><path stroke="currentColor" d="M12 21V10M8 14L12 10L16 14"/></g></>);

/** Shared code control for the workspace and its panels. */
export const Code2 = symbol('code', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7.5 7L2.5 12L7.5 17 M16.5 7L21.5 12L16.5 17"/><path stroke="currentColor" d="M14 3L10 21"/></g></>);

/** Shared coins control for the workspace and its panels. */
export const Coins = symbol('coins', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3.5 6V18L7 21H17L20.5 18V6 M3.5 12L7 15H17L20.5 12"/><path stroke="currentColor" d="M3.5 6L7 3H17L20.5 6L17 9H7Z"/></g></>);

/** Shared columns control for the workspace and its panels. */
export const Columns = symbol('columns', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4H18L21 7V20H3Z"/><path stroke="currentColor" d="M9 4V20M15 4V20"/></g></>);

/** Shared copy control for the workspace and its panels. */
export const Copy = symbol('copy', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M8 11L11 8H21V18L18 21H8Z"/><path stroke="currentColor" d="M5 16H3V6L6 3H16V5"/></g></>);
export const CopyIcon = Copy;

/** Shared corner-down-left control for the workspace and its panels. */
export const CornerDownLeft = symbol('corner-down-left', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M20 3V12L17 15H4"/><path stroke="currentColor" d="M10 8L3 15L9 21"/></g></>);

/** Shared chip control for the workspace and its panels. */
export const Cpu = symbol('chip', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 8L8 5H19V16L16 19H5ZM9 5V2.5M15 5V2.5M9 19V21.5M15 19V21.5M5 9H2.5M5 15H2.5M19 9H21.5M19 15H21.5"/><path stroke="currentColor" d="M9 11L11 9H15V13L13 15H9Z"/></g></>);
export const Download = ArrowDownToLine;
export const DownloadIcon = ArrowDownToLine;

/** Shared pencil control for the workspace and its panels. */
export const Edit = symbol('pencil', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 21V15L15 3H17L21 7V9L9 21Z M3 15L9 21"/><path stroke="currentColor" d="M12 6L18 12M14 21H21"/></g></>);
export const Edit2 = Edit;
export const Edit3 = Edit;

/** Shared eraser control for the workspace and its panels. */
export const EraserIcon = symbol('eraser', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 14L14 3L21 10L10 21H8L3 16ZM10 21H21"/><path stroke="currentColor" d="M8 9L15 16"/></g></>);

/** Shared expand control for the workspace and its panels. */
export const Expand = symbol('expand', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M13 3H21V11M11 21H3V13"/><path stroke="currentColor" d="M21 3L14 10M3 21L10 14"/></g></>);
export const ExternalLink = ArrowUpRight;

/** Shared eye control for the workspace and its panels. */
export const Eye = symbol('eye', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 11L9.5 4H14.5L21.5 11V13L14.5 20H9.5L2.5 13Z"/><path stroke="currentColor" d="M9 10.5L10.5 9H13.5L15 10.5V13.5L13.5 15H10.5L9 13.5Z"/></g></>);

/** Shared eye-off control for the workspace and its panels. */
export const EyeOff = symbol('eye-off', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M6.5 7.5L2.5 11.5V12.5L10 20H14L17 17M10 4H14L21.5 11.5V12.5L20 14M9 9V13.5L10.5 15H15"/><path stroke="currentColor" d="M3 3L21 21"/></g></>);

/** Shared file-zip control for the workspace and its panels. */
export const FileArchiveIcon = symbol('file-zip', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 3H14L19 8V21H5ZM15 4V8H19"/><path stroke="currentColor" d="M8 6H10M10 8.5H12M8 11H10M10 13.5H12M8 16H12V18.5H8Z"/></g></>);

/** Shared file-code control for the workspace and its panels. */
export const FileCode2 = symbol('file-code', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 3H14L19 8V21H5ZM13 3V9H19"/><path stroke="currentColor" d="M10.5 12L7.5 15L10.5 18M13.5 12L16.5 15L13.5 18"/></g></>);
export const FileCodeIcon = FileCode2;

/** Shared document control for the workspace and its panels. */
export const FileIcon = symbol('document', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 5L8 2H14L19 7V22H5Z M13 2V8H19"/><path stroke="currentColor" d="M8 13H16M8 17H14"/></g></>);

/** Shared file-text control for the workspace and its panels. */
export const FileText = symbol('file-text', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 3H14L19 8V21H5ZM13 3V9H19"/><path stroke="currentColor" d="M8 13H16M8 17H14"/></g></>);
export const FileTextIcon = FileText;
export const FileUp = CloudUpload;

/** Shared filter control for the workspace and its panels. */
export const Filter = symbol('filter', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4H21V7L14 14V19L10 21V14L3 7Z"/><path stroke="currentColor" d="M7 8H17"/></g></>);

/** Shared flag control for the workspace and its panels. */
export const Flag = symbol('flag', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 2.5V21.5"/><path stroke="currentColor" d="M4 5L6.5 2.5H12L15 5.5H20.5V15.5H14L11 12.5H6.5L4 15Z"/></g></>);

/** Shared folder control for the workspace and its panels. */
export const Folder = symbol('folder', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 7L6 4H10L13 7H21V17L18 20H3Z"/><path stroke="currentColor" d="M3 11H17"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M2 6L5 3H10L13 6H22V18L19 21H2Z M5 10H19L17 12H5Z"/></>);

/** Shared folder-open control for the workspace and its panels. */
export const FolderOpen = symbol('folder-open', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 19V5H9L12 8H19V11"/><path stroke="currentColor" d="M3 19L6 11H21L18 19Z"/></g></>);

/** Shared folder-add control for the workspace and its panels. */
export const FolderPlus = symbol('folder-add', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 5H9L12 8H21V17L18 20H3Z"/><path stroke="currentColor" d="M8 14H16M12 10V18"/></g></>);
export const FolderUp = FolderPlus;

/** Shared git-branch control for the workspace and its panels. */
export const GitBranch = symbol('git-branch', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3.5 4.5L5 3H7L8.5 4.5V6.5L7 8H5L3.5 6.5ZM3.5 17.5L5 16H7L8.5 17.5V19.5L7 21H5L3.5 19.5ZM6 8V16"/><path stroke="currentColor" d="M15.5 4.5L17 3H19L20.5 4.5V6.5L19 8H17L15.5 6.5ZM18 8V10L15 13H9L6 16"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M2.5 3.5L4.5 1.5H7.5L9.5 3.5V7L7.5 9V12.5L9 11H14.5L16.5 9L14.5 7V3.5L16.5 1.5H19.5L21.5 3.5V7L19.5 9V10L15.5 14H10L8 16L9.5 17.5V20.5L7.5 22.5H4.5L2.5 20.5V17.5L4.5 15.5V9L2.5 7ZM4.75 4H7.25V6.5H4.75ZM16.75 4H19.25V6.5H16.75ZM4.75 17.75H7.25V20.25H4.75Z"/></>);
export const GitBranchIcon = GitBranch;

/** Shared commit control for the workspace and its panels. */
export const GitCommit = symbol('commit', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 12H6.5 M17.5 12H21.5"/><path stroke="currentColor" d="M6.5 9.5L9.5 6.5H14.5L17.5 9.5V14.5L14.5 17.5H9.5L6.5 14.5Z"/></g></>);
export const GitCompare = GitBranch;
export const GitFork = GitBranch;

/** Shared pull-request control for the workspace and its panels. */
export const GitMerge = symbol('pull-request', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4.5L4.5 3H6.5L8 4.5V6.5L6.5 8H4.5L3 6.5ZM3 17.5L4.5 16H6.5L8 17.5V19.5L6.5 21H4.5L3 19.5ZM16 17.5L17.5 16H19.5L21 17.5V19.5L19.5 21H17.5L16 19.5ZM5.5 8V16"/><path stroke="currentColor" d="M18.5 16V9L15.5 6H11.5 M15 2.5L11.5 6L15 9.5"/></g></>);

/** Shared globe control for the workspace and its panels. */
export const Globe = symbol('globe', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 8L8 2.5H16L21.5 8V16L16 21.5H8L2.5 16ZM2.5 12H21.5"/><path stroke="currentColor" d="M11 2.5L8 8V16L11 21.5 M13 2.5L16 8V16L13 21.5"/></g></>);

/** Shared grid control for the workspace and its panels. */
export const Grid = symbol('grid', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 3H10V10H3ZM3 14H10V21H3ZM14 14H21V21H14Z"/><path stroke="currentColor" d="M14 3H19L21 5V10H14Z"/></g></>);

/** Shared help control for the workspace and its panels. */
export const HelpCircle = symbol('help', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 8L8 3H16L21 8V16L17 20H10L9 21H3Z"/><path stroke="currentColor" d="M9 9V8L10 7H14L15 8V10L12 13V14M12 15.5V17.5"/></g></>);

/** Shared history control for the workspace and its panels. */
export const History = symbol('history', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 10V8L8 3H16L21 8V16L16 21H8L4 17M12 7V12L16 15"/><path stroke="currentColor" d="M3 4V10H9"/></g></>);

/** Shared home control for the workspace and its panels. */
export const Home = symbol('home', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 20V10L10 3H14L21 10V20H15V14H9V20Z"/><path stroke="currentColor" d="M9 10H15"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M2 22V10L10 2H14L22 10V19L19 22H14V14H10V22Z M9 8H15V10H9Z"/></>);

/** Shared image control for the workspace and its panels. */
export const Image = symbol('image', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 6.5L5.5 3.5H21.5V17.5L18.5 20.5H2.5ZM2.5 17L9 10.5L15 16.5L18 13.5L21.5 17"/><path stroke="currentColor" d="M13.75 7.75L14.75 6.75H16.25L17.25 7.75V9.25L16.25 10.25H14.75L13.75 9.25Z"/></g></>);

/** Shared info control for the workspace and its panels. */
export const Info = symbol('info', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M8 3H16L21 8V16L16 21H8L3 16V8Z"/><path stroke="currentColor" d="M12 6.5V8.5M9.5 11H12V17M9 17H15"/></g></>);

/** Shared key control for the workspace and its panels. */
export const Key = symbol('key', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M11 6L14 3H18L21 6V10L18 13H14L11 16H8V19H6V21H3V17L11 9Z"/><path stroke="currentColor" d="M15 8H17.5"/></g></>);
export const KeyRound = Key;

/** Shared translate control for the workspace and its panels. */
export const Languages = symbol('translate', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 6H15M9 3V6M13 6L10 12L4 18M5 9L10 14"/><path stroke="currentColor" d="M12 21L17 9L21.5 21M14 17H20"/></g></>);
export const ListChecks = ClipboardList;
export const ListTodo = ClipboardList;

/** Shared loading control for the workspace and its panels. */
export const Loader2 = symbol('loading', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M18 5L21 8V16L16 21H8L3 16V12"/><path stroke="currentColor" d="M3 9L9 3H15"/></g></>);

/** Shared lock control for the workspace and its panels. */
export const Lock = symbol('lock', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 12L7 9H20V18L17 21H4Z M7 9V5L10 2.5H14L17 5V9"/><path stroke="currentColor" d="M12 13V17"/></g></>);

/** Shared login control for the workspace and its panels. */
export const LogIn = symbol('login', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M10 3H18L21 6V21H10"/><path stroke="currentColor" d="M3 12H15M9 6L15 12L9 18"/></g></>);

/** Shared mail control for the workspace and its panels. */
export const Mail = symbol('mail', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 8L5.5 5H21.5V16L18.5 19H2.5Z"/><path stroke="currentColor" d="M3.5 7L10 13.5H14L21 6.5"/></g></>);
export const Maximize2 = Expand;

/** Shared menu control for the workspace and its panels. */
export const Menu = symbol('menu', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 5H21.5M2.5 19H17"/><path stroke="currentColor" d="M2.5 12H21.5"/></g></>);

/** Shared chat control for the workspace and its panels. */
export const MessageSquare = symbol('chat', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 7L6 4H21V14L18 17H10L5 21V17H3Z"/><path stroke="currentColor" d="M7 9H17M7 12.5H13"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M2 6L5 3H22V15L19 18H11L7 22H4V18H2Z M6 7H18V9H6Z M6 12H14V14H6Z"/></>);
export const MessageSquareIcon = MessageSquare;

/** Shared messages control for the workspace and its panels. */
export const MessageSquarePlus = symbol('messages', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 6L5.5 3H17V11L14 14H9L5 17V14H2.5Z"/><path stroke="currentColor" d="M20.5 8V18H18V21L14 18H10"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M2 5L5 2H17V12L14 15H9L6 18H4V15H2Z M6 7H13V9H6Z M19 7H22V19H20V22H18L15 19H10V17H16L19 14Z"/></>);
export const MessageSquarePlusIcon = MessageSquarePlus;
export const MessageSquareText = MessageSquarePlus;

/** Shared microphone control for the workspace and its panels. */
export const Mic = symbol('microphone', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 10V14L9 18H15L19 14V10 M12 18V21.5 M8 21.5H16"/><path stroke="currentColor" d="M8.5 5L11 2.5H15.5V12L13 14.5H8.5Z"/></g></>);

/** Shared minimize control for the workspace and its panels. */
export const Minimize2 = symbol('minimize', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 9H9V3M15 21V15H21"/><path stroke="currentColor" d="M15 3V9H21M3 15H9V21"/></g></>);

/** Shared minus control for the workspace and its panels. */
export const Minus = symbol('minus', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 12H15"/><path stroke="currentColor" d="M15 12H21"/></g></>);

/** Shared monitor control for the workspace and its panels. */
export const MonitorPlay = symbol('monitor', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 6L5.5 3H21.5V13.5L18.5 16.5H2.5ZM12 16.5V21M7 21H17"/><path stroke="currentColor" d="M6.5 10.5L11 6 M10 13L16 7"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M1.5 5.5L5 2H22.5V14L19 17.5H14V19H18L20 21V22H4V21L6 19H10V17.5H1.5Z M5 10L10 5H13L8 10Z M8 13L16 5H19L11 13Z"/></>);

/** Shared moon control for the workspace and its panels. */
export const Moon = symbol('moon', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M10 3V9L15 14H21V16L16 21H9L3 15V8L8 3Z"/><path stroke="currentColor" d="M17.5 3V10M14 6.5H21"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M10 2V9L15 14H22V16L16 22H8L2 16V8L8 2Z M16 2H19V5H22V8H19V11H16V8H13V5H16Z"/></>);

/** Shared more-horizontal control for the workspace and its panels. */
export const MoreHorizontal = symbol('more-horizontal', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 10.5H6V13.5H3ZM18 10.5H21V13.5H18Z"/><path stroke="currentColor" d="M10.5 10.5H13.5V13.5H10.5Z"/></g></>);

/** Shared package control for the workspace and its panels. */
export const Package = symbol('package', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 7L12 2.5L21 7V17L12 21.5L3 17Z M3 7L12 11.5L21 7 M12 11.5V21.5"/><path stroke="currentColor" d="M7.5 4.75L16.5 9.25V14"/></g></>);

/** Shared palette control for the workspace and its panels. */
export const Palette = symbol('palette', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 9L9 3H15L21 9V14L19 16H15L13 18V21H9L3 15Z"/><path stroke="currentColor" d="M6 12.5H8M8 8.5H10M12 7H14M15.5 10.5H17.5"/></g></>);

/** Shared sidebar control for the workspace and its panels. */
export const PanelLeftClose = symbol('sidebar', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4H18L21 7V20H3Z"/><path stroke="currentColor" d="M9 4V20"/></g></>);
export const PanelLeftOpen = PanelLeftClose;

/** Shared paperclip control for the workspace and its panels. */
export const Paperclip = symbol('paperclip', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M20.5 11L11 20.5H6L3 17.5V13L13 3H18L21 6V8"/><path stroke="currentColor" d="M17 7L8 16L7 15L13 9"/></g></>);
export const PaperclipIcon = Paperclip;

/** Shared pause control for the workspace and its panels. */
export const Pause = symbol('pause', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 8L8 2.5H16L21.5 8V16L16 21.5H8L2.5 16Z"/><path stroke="currentColor" d="M9.5 7.5V16.5M14.5 7.5V16.5"/></g></>);
export const Pencil = Edit;
export const PencilIcon = Edit;

/** Shared pin control for the workspace and its panels. */
export const Pin = symbol('pin', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4.5 7L9 2.5H15L19.5 7V13L12 21.5L4.5 13Z"/><path stroke="currentColor" d="M9 8.5L10.5 7H13.5L15 8.5V11.5L13.5 13H10.5L9 11.5Z"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M3.5 6.5L8.5 1.5H15.5L20.5 6.5V14L12 22.5L3.5 14ZM8 8L10 6H14L16 8V12L14 14H10L8 12Z"/></>);

/** Shared play control for the workspace and its panels. */
export const Play = symbol('play', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 8L8 2.5H16L21.5 8V16L16 21.5H8L2.5 16Z"/><path stroke="currentColor" d="M10 8V16L15.5 12Z"/></g></>);

/** Shared plus control for the workspace and its panels. */
export const Plus = symbol('plus', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 12H21.5"/><path stroke="currentColor" d="M12 2.5V21.5"/></g></>);

/** Shared puzzle control for the workspace and its panels. */
export const Puzzle = symbol('puzzle', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 7H9V4.5L10.5 3H13.5L15 4.5V7H18V11H20L21.5 12.5V15L20 16.5H18V21H4.5L3 19.5V16H5L7 14V13L5 11H3Z"/><path stroke="currentColor" d="M10 21V18.5L11.5 17H13L14.5 18.5V21"/></g></>);

/** Shared refresh control for the workspace and its panels. */
export const RefreshCw = symbol('refresh', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 10V8L8 3H15L20.5 8.5M21 14V16L16 21H9L3.5 15.5"/><path stroke="currentColor" d="M15 9H21V3M9 15H3V21"/></g></>);

/** Shared undo control for the workspace and its panels. */
export const RotateCcw = symbol('undo', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 10H16L21 15V21"/><path stroke="currentColor" d="M10 3L3 10L10 17"/></g></>);

/** Shared save control for the workspace and its panels. */
export const Save = symbol('save', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 3H17L21 7V21H3ZM7 3V9H16V3"/><path stroke="currentColor" d="M7 21V14H17V21M13 5V7"/></g></>);

/** Shared search control for the workspace and its panels. */
export const Search = symbol('search', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7 3H13L17 7V13L13 17H7L3 13V7Z M15 15L21.5 21.5"/><path stroke="currentColor" d="M7 10V8.5L8.5 7H11"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M6 2H14L18 6V13L16 15L22 21V22H18L13 17H6L2 13V6Z M8 5L5 8V11.5L7.5 14H12L15 11V8L12 5Z"/></>);

/** Shared send control for the workspace and its panels. */
export const Send = symbol('send', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 10L20 3H21L17 21L11 15L7 18V13Z"/><path stroke="currentColor" d="M7 13L20 4"/></g></>);
export const SendHorizonalIcon = ArrowUp;

/** Shared server control for the workspace and its panels. */
export const Server = symbol('server', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 5.5L5.5 3H21V7.5L18.5 10H3ZM3 16.5L5.5 14H21V18.5L18.5 21H3Z"/><path stroke="currentColor" d="M6.5 6.5H9 M6.5 17.5H9 M13 6.5H17.5 M13 17.5H17.5"/></g></>);

/** Shared settings control for the workspace and its panels. */
export const Settings = symbol('settings', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M9 5V2.5H15V5L17 6L19.5 5L22 10L19.5 11V13L22 14L19.5 19L17 18L15 19V21.5H9V19L7 18L4.5 19L2 14L4.5 13V11L2 10L4.5 5L7 6Z"/><path stroke="currentColor" d="M11 9H13L15 11V13L13 15H11L9 13V11Z"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M8.5 1.5H15.5V4.5L17 5.3L20 4L22.5 10L20 11V13L22.5 14L20 20L17 18.7L15.5 19.5V22.5H8.5V19.5L7 18.7L4 20L1.5 14L4 13V11L1.5 10L4 4L7 5.3L8.5 4.5Z M10 8L8 10V14L10 16H14L16 14V10L14 8Z"/></>);

/** Shared sliders control for the workspace and its panels. */
export const Settings2 = symbol('sliders', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2 7H6M11 7H22M2 17H13M18 17H22"/><path stroke="currentColor" d="M6 5L8 3H11V10H6Z M13 14H18V19L16 21H13Z"/></g></>);

/** Shared shield control for the workspace and its panels. */
export const Shield = symbol('shield', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 5L12 3L20 5V14L13 21H11L4 14Z"/><path stroke="currentColor" d="M12 3V21"/></g></>);

/** Shared shield-check control for the workspace and its panels. */
export const ShieldCheck = symbol('shield-check', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 5L12 3L20 5V14L13 21H11L4 14Z"/><path stroke="currentColor" d="M8 11L11 14L16.5 8.5"/></g></>);
export const Sliders = Settings2;

/** Shared smile control for the workspace and its panels. */
export const Smile = symbol('smile', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M8 3H16L21 8V16L16 21H8L3 16V8Z M9 8V11M15 8V11"/><path stroke="currentColor" d="M7.5 14L10 16.5H14L16.5 14"/></g></>);

/** Shared wand control for the workspace and its panels. */
export const Sparkles = symbol('wand', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 18L15 6L18 9L6 21H3Z M11 10L14 13"/><path stroke="currentColor" d="M7 3V9M4 6H10M18 14V20M15 17H21M20 3V6M18.5 4.5H21.5"/></g></>);

/** Shared star control for the workspace and its panels. */
export const Star = symbol('star', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M14 6L15 8L21.5 9L16.5 14L17.5 21L12 18L6.5 21L7.5 14L2.5 9L9 8L10 6"/><path stroke="currentColor" d="M9 8L12 2.5L15 8"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M11 2H13L16 7L22.5 8V10L18 14L19 21.5H17L12 19L7 21.5H5L6 14L1.5 10V8L8 7Z"/></>);

/** Shared sun control for the workspace and its panels. */
export const Sun = symbol('sun', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M10 7H14L17 10V14L14 17H10L7 14V10Z"/><path stroke="currentColor" d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M10 6.5H14L17.5 10V14L14 17.5H10L6.5 14V10Z M10.5 1.5H13.5V4.5H10.5Z M10.5 19.5H13.5V22.5H10.5Z M1.5 10.5H4.5V13.5H1.5Z M19.5 10.5H22.5V13.5H19.5Z M3.5 5.5L5.5 3.5L7.5 5.5L5.5 7.5Z M16.5 5.5L18.5 3.5L20.5 5.5L18.5 7.5Z M3.5 18.5L5.5 16.5L7.5 18.5L5.5 20.5Z M16.5 18.5L18.5 16.5L20.5 18.5L18.5 20.5Z"/></>);

/** Shared tag control for the workspace and its panels. */
export const Tag = symbol('tag', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 5.5L5.5 3H12.5L21 11.5V14L14 21H11.5L3 12.5Z"/><path stroke="currentColor" d="M6.25 7.25L7.25 6.25H8.75L9.75 7.25V8.75L8.75 9.75H7.25L6.25 8.75Z"/></g></>);

/** Shared target control for the workspace and its panels. */
export const Target = symbol('target', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M13 3H8L3 8V16L8 21H16L21 16V11M11 8H9L8 9V14L10 16H15L16 15V13"/><path stroke="currentColor" d="M11 13L20 4M16 8V5L19 2V5H22L19 8Z"/></g></>);

/** Shared terminal control for the workspace and its panels. */
export const Terminal = symbol('terminal', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 7L5.5 4H21.5V17L18.5 20H2.5Z"/><path stroke="currentColor" d="M6.5 8L10.5 12L6.5 16 M12.5 16H18"/></g></>, <><path fill="currentColor" fillRule="evenodd" d="M1.5 6.5L5 3H22.5V17.5L19 21H1.5ZM5 8.5L6.5 7L11.5 12L6.5 17L5 15.5L8.5 12Z M12 15H18.5V17H12Z"/></>);

/** Shared timer control for the workspace and its panels. */
export const Timer = symbol('timer', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M9 3H8L3 8V16L8 21H16L21 16V15"/><path stroke="currentColor" d="M12 3H16L21 8V12H12Z"/></g></>);

/** Shared trash control for the workspace and its panels. */
export const Trash2 = symbol('trash', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 6V21H16L19 18V6M2 6H22M8 6V3H16V6"/><path stroke="currentColor" d="M10 10V17M14 10V17"/></g></>);
export const Upload = ArrowUpFromLine;

/** Shared user control for the workspace and its panels. */
export const User = symbol('user', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 22V18L7 14H17L21 18V22"/><path stroke="currentColor" d="M10 3H14L16 5V9L14 11H10L8 9V5Z"/></g></>);

/** Shared people control for the workspace and its panels. */
export const Users = symbol('people', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2 21V17L6 13H12L16 17V21 M6 6L8 4H11L13 6V9L11 11H8L6 9Z"/><path stroke="currentColor" d="M16 4H18L20 6V9L18 11H16M17 14H19L22 17V21"/></g></>);

/** Shared volume control for the workspace and its panels. */
export const Volume2 = symbol('volume', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 8.5H6L10.5 4H12V20H10.5L6 15.5H2.5Z"/><path stroke="currentColor" d="M15 8.5L17 10.5V13.5L15 15.5 M18 5.5L21.5 9V15L18 18.5"/></g></>);

/** Shared webhook control for the workspace and its panels. */
export const Webhook = symbol('webhook', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M10 17H14 M7 14L10.5 8 M17 14L13.5 8"/><path stroke="currentColor" d="M9 4L10.5 2.5H13.5L15 4V7L13.5 8.5H10.5L9 7ZM2.5 15.5L4 14H7L8.5 15.5V18.5L7 20H4L2.5 18.5ZM15.5 15.5L17 14H20L21.5 15.5V18.5L20 20H17L15.5 18.5Z"/></g></>);

/** Shared offline control for the workspace and its panels. */
export const WifiOff = symbol('offline', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 9V8L5 6M9 3H16L21 8V15M19 18L16 21H8L3 16V15M9 9L8 10V14L10 16H14L15 15M12 8H14L16 10V12"/><path stroke="currentColor" d="M3 3L21 21"/></g></>);

/** Shared close control for the workspace and its panels. */
export const X = symbol('close', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 4L20 20"/><path stroke="currentColor" d="M20 4L4 20"/></g></>);
export const XIcon = X;

/** Shared lightning control for the workspace and its panels. */
export const Zap = symbol('lightning', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M13 3H16L14 10H20V11L11 21H8L10 14H4V13Z"/><path stroke="currentColor" d="M3 8L7 4M17 20L21 16"/></g></>);

/** plug glyph for panel controls. */
export const Plug = symbol('plug', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 8.5H19V13L15 17H9L5 13Z M12 17V21.5"/><path stroke="currentColor" d="M8 8.5V2.5 M16 8.5V2.5"/></g></>);

/** square glyph for panel controls. */
export const Square = symbol('square', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 3H21V21H3Z" fill="inherit"/></g></>);

/** book-open glyph for panel controls. */
export const BookOpen = symbol('book-open', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M12 6L9 4H3V18H9L12 20L15 18H21V4H15ZM12 6V20"/></g></>);

/** server-crash glyph for panel controls. */
export const ServerCrash = symbol('server-crash', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 3H21V10H3ZM11 14H3V21H11M6 6.5H9M6 17.5H9M14 14L21 21M21 14L14 21"/></g></>);

/** shield-alert glyph for panel controls. */
export const ShieldAlert = symbol('shield-alert', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 5L12 3L20 5V14L13 21H11L4 14ZM12 7V13M12 15V17"/></g></>);

/** shield-off glyph for panel controls. */
export const ShieldOff = symbol('shield-off', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7 4L12 3L20 5V13L18 15M4 8V14L11 21H13L16 18M2 2L22 22"/></g></>);

/** grip-vertical glyph for panel controls. */
export const GripVertical = symbol('grip-vertical', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path strokeWidth="3" d="M8 4V7M16 4V7M8 10.5V13.5M16 10.5V13.5M8 17V20M16 17V20"/></g></>);

/** pin-off glyph for panel controls. */
export const PinOff = symbol('pin-off', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M9 5L12 2L22 12L19 15L17 14M5 10L3 11L13 21L15 17M8 16L2 22M2 2L22 22"/></g></>);

/** brain glyph for panel controls. */
export const Brain = symbol('brain', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M12 5L10 3H7L5 5V8L3 10V14L5 16V18L8 21H10L12 19L14 21H16L19 18V16L21 14V10L19 8V5L17 3H14L12 5V19M5 8H8L10 10M5 16H8V13M19 8H16L14 10M19 16H16V13"/></g></>);

/** list glyph for panel controls. */
export const List = symbol('list', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 5H6M3 12H6M3 19H6M9 5H21M9 12H21M9 19H21"/></g></>);

/** circle glyph for panel controls. */
export const Circle = symbol('circle', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><circle cx="12" cy="12" r="9" fill="inherit" /></g></>);

/** eclipse glyph for panel controls. */
export const SunMoon = symbol('eclipse', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 9L9 5H15L19 9V15L15 19H9L5 15Z M9 5L13 9V15L9 19"/><path stroke="currentColor" d="M12 2.5V4M12 20V21.5M2.5 12H5M19 12H21.5M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4"/></g></>);

/** table glyph for panel controls. */
export const TableProperties = symbol('table', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4H18L21 7V20H3ZM3 14H21M9 9V20M15 9V20"/><path stroke="currentColor" d="M3 9H21"/></g></>);

/** binary glyph for panel controls. */
export const Binary = symbol('binary', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 4.5L4.5 3H8L9.5 4.5V8L8 9.5H4.5L3 8Z M14.5 16L16 14.5H19.5L21 16V19.5L19.5 21H16L14.5 19.5Z"/><path stroke="currentColor" d="M14 5L16 3H18V9.5M15 9.5H21M3 16L5 14H7V21M4 21H10"/></g></>);

/** shapes glyph for panel controls. */
export const Blocks = symbol('shapes', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 14H10V21H3Z M14 16L16 14H19L21 16V19L19 21H16L14 19Z"/><path stroke="currentColor" d="M11 3H13L18 10H6Z"/></g></>);
export const Box = Package;
export const Cog = Settings;

/** kettle glyph for panel controls. */
export const Coffee = symbol('kettle', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7 8H17V21H6V14L2 8H7ZM17 10H21V16L17 18M6 5H18"/><path stroke="currentColor" d="M10 2V5M10 12V17"/></g></>);

/** database glyph for panel controls. */
export const Database = symbol('database', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 5L8 3H16L20 5V19L16 21H8L4 19Z M4 6L8 8H16L20 6"/><path stroke="currentColor" d="M4 12L8 14H16L20 12"/></g></>);
export const File = FileIcon;

/** file-check glyph for panel controls. */
export const FileCheck = symbol('file-check', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 3H14L19 8V21H5ZM13 3V9H19"/><path stroke="currentColor" d="M8 15L11 18L16.5 12.5"/></g></>);
export const FileCode = FileCode2;
export const FileSpreadsheet = TableProperties;
export const FileType = FileIcon;

/** flame glyph for panel controls. */
export const Flame = symbol('flame', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M10 3L15 8V11L18 8L21 14V16L16 21H8L3 16V13L9 7ZM9 19V16L12 13L15 16V19"/></g></>);

/** flask glyph for panel controls. */
export const FlaskConical = symbol('flask', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M7 3H17M9 3V10L3 18V19L5 21H19L21 19V18L15 10V3"/><path stroke="currentColor" d="M7 13H17M10 17H12M12 9V7"/></g></>);

/** gem glyph for panel controls. */
export const Gem = symbol('gem', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 9L7 4H17L21.5 9V10L13 20H11L2.5 10Z M3 9.5H21"/><path stroke="currentColor" d="M11 4L8 9.5L12 20L16 9.5L13 4"/></g></>);

/** hash glyph for panel controls. */
export const Hash = symbol('hash', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M9 3L6 21M18 3L15 21M3 9H22M2 15H21"/></g></>);

/** hexagon glyph for panel controls. */
export const Hexagon = symbol('hexagon', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M12 2L21 7V17L12 22L3 17V7Z"/></g></>);

/** music glyph for panel controls. */
export const Music2 = symbol('music', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M9 17V6L20.5 2.5V14 M9 10L20.5 6.5"/><path stroke="currentColor" d="M3 17L5 15H9V19L7 21H3ZM14.5 14L16.5 12H20.5V16L18.5 18H14.5Z"/></g></>);

/** note glyph for panel controls. */
export const NotebookPen = symbol('note', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 6L7 3H20V14L13 21H4Z M13 21V14H20"/><path stroke="currentColor" d="M8 8H16M8 11H12"/></g></>);
export const Scroll = FileIcon;

/** math glyph for panel controls. */
export const SquareFunction = symbol('math', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 6.5H10M6.5 3V10M14 6.5H21M3.5 14L10 20.5M3.5 20.5L10 14"/><path stroke="currentColor" d="M14 15H21M14 19.5H21"/></g></>);

/** film glyph for panel controls. */
export const Video = symbol('film', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M2.5 6L5 3.5H21.5V18L19 20.5H2.5ZM6.5 3.5V20.5M17.5 3.5V20.5M2.5 9H6.5M2.5 15H6.5M17.5 9H21.5M17.5 15H21.5"/><path stroke="currentColor" d="M10.5 8.5V15.5L14.5 12Z"/></g></>);
export const Workflow = GitBranch;
export const ChevronsUpDown = ArrowUpDown;

/** circle-dashed glyph for panel controls. */
export const CircleDashed = symbol('circle-dashed', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><circle cx="12" cy="12" r="9" strokeDasharray="4.15 2.92"/></g></>);

/** hand glyph for panel controls. */
export const Hand = symbol('hand', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 11V6L6 5H8V11M8 5V3L9 2H11L12 3V11M12 5V4L13 3H15L16 4V12M16 7L17 6H19L20 7V16L16 21H10L3 14V12L4 11L9 15"/></g></>);

/** shield-question glyph for panel controls. */
export const ShieldQuestion = symbol('shield-question', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M4 5L12 3L20 5V14L13 21H11L4 14ZM9.7 9V8L11 6.7H13L14.5 8.2V10L12 12V13.5M12 15V17"/></g></>);
export const ShieldAlertIcon = ShieldAlert;
export const SquareIcon = Square;
export const BrainIcon = Brain;

/** bookmark glyph for panel controls. */
export const BookMarked = symbol('bookmark', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 21V6L8 3H19V21L12 16Z"/><path stroke="currentColor" d="M9 8H15"/></g></>);

/** quote glyph for panel controls. */
export const TextQuoteIcon = symbol('quote', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 6H10V15L7 18H4V17L6 15V13H3Z"/><path stroke="currentColor" d="M14 6H21V15L18 18H15V17L17 15V13H14Z"/></g></>);

/** image-off glyph for panel controls. */
export const ImageOff = symbol('image-off', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 7V20H16M8 4H21V17M3 18L9 12L15 18M17 7V10M2 2L22 22"/></g></>);
export const LockKeyhole = Lock;
export const BadgeCheck = ShieldCheck;
export const CircleHelp = HelpCircle;

/** gauge glyph for panel controls. */
export const Gauge = symbol('gauge', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M3 18V11L8 6H16L21 11V18H3ZM12 15L17.5 9.5M6 13H8M12 9V11"/></g></>);
export const TerminalSquare = Terminal;

/** bell-off glyph for panel controls. */
export const BellOff = symbol('bell-off', <><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M5 9V14L3 17H16M8 5L10 3H14L19 8V14M9 20H15M2 2L22 22"/></g></>);

/** alarm glyph for panel controls. */
export const BellRing = symbol('alarm', <><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" strokeMiterlimit="2" strokeLinecap="butt"><path d="M9 5H15L20 10V16L15 21H9L4 16V10ZM6 19L4 21M18 19L20 21M12 9V13L15 16"/><path stroke="currentColor" d="M3 7L7 3M17 3L21 7"/></g></>);
