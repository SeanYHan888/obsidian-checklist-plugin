/**
 * Returns whether a Markdown task status is terminal for Checklist filtering.
 *
 * Tasks-plugin statuses such as `[/]` remain actionable and visible. Done
 * (`[x]`/`[X]`) and cancelled (`[-]`) tasks are terminal.
 */
export const todoLineIsChecked = (line: string) =>
  /^(\s|\>)*([\-\*]|[0-9]+\.)\s\[(x|X|-)\]/.test(line)
