/** Sends form answers to /api/lead. False when that did not work, so the form can open an email draft instead. */
export const sendLead = (fields: Record<string, unknown>) =>
  fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields) }).then((r) => r.ok, () => false);
