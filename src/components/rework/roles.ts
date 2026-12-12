import type { ChordNoteRoles } from "../../theory/rework";

// Display precedence for colouring only: the first role found wins.
export const ROLE_PRIORITY: ChordNoteRoles[] = ['root', 'bass', 'tone'];

export function topRole(roles: ChordNoteRoles[]): ChordNoteRoles | undefined {
  return ROLE_PRIORITY.find(r => roles.includes(r));
}
