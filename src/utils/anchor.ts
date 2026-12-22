/** 作品IDからページ内リンク用のアンカーIDを作る（空白や記号を含むIDにも対応） */
export function workAnchorId(projectId: string): string {
  return `work-${projectId.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}
