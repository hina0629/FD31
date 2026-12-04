// lib/redirect.ts
// ログイン後の遷移先として安全なパスだけを返す（オープンリダイレクト対策）
// 自サイト内の絶対パス（"/" で始まり "//" や "/\" で始まらない）のみ許可する
export function getSafeRedirectPath(value: string | null | undefined, fallback = "/mypage"): string {
  if (!value) return fallback
  if (!value.startsWith("/")) return fallback
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback
  return value
}