/** Who sees the first-launch walkthrough. A list that already has payments skips it. */
export type OnboardingDecision = "show" | "skip" | "skipExistingUser"

export type Hint = "add" | "status" | "more" | "months" | "settings"

export const HINTS: readonly Hint[] = ["add", "status", "more", "months", "settings"]

const LATER: readonly Hint[] = ["status", "more", "months", "settings"]

export const hintCopy: Record<Hint, { title: string; message: string }> = {
  add: { title: "Add your first payment", message: "Enter a name, amount, and due day." },
  status: { title: "Mark it paid", message: "Tap the circle when you've paid it." },
  more: { title: "Tap for more", message: "Open a payment to edit, skip, or remove it." },
  months: { title: "Every month, organized", message: "Switch months to view your history." },
  settings: { title: "Settings live here", message: "Tap the Cushn logo at the top for settings." },
}

export function onboardingDecision(completed: boolean, hasPayments: boolean): OnboardingDecision {
  if (completed) return "skip"
  return hasPayments ? "skipExistingUser" : "show"
}

/**
 * One hint at a time, and only when it has something to point at.
 * Finishing a later hint ends the sequence for this launch, so the notes never become a tour.
 */
export function nextHint(seen: ReadonlySet<Hint>, paymentCount: number, finishedThisLaunch: boolean): Hint | null {
  if (paymentCount === 0) return seen.has("add") ? null : "add"
  if (finishedThisLaunch) return null
  return LATER.find((hint) => !seen.has(hint)) ?? null
}
