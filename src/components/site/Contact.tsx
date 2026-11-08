import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(20).refine((v) => v === "" || /^[+\d][\d\s()-]{6,19}$/.test(v), "Enter a valid phone number"),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(1000),
});

export const SOCIALS = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2">
      <div>
        <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-brick">Contact</p>
        <h2 className="reveal mt-4 text-4xl font-medium text-deep md:text-6xl">Let&rsquo;s talk <em className="text-forest">fresh.</em></h2>
        <ul className="mt-10 space-y-5 text-deep">
          <li className="flex gap-4"><MapPin className="h-5 w-5 text-brick" /> Farm address — to be added</li>
          <li className="flex gap-4"><Clock className="h-5 w-5 text-brick" /> Business hours — to be added</li>
          <li className="flex gap-4"><Phone className="h-5 w-5 text-brick" /> Phone number — to be added</li>
          <li className="flex gap-4"><Mail className="h-5 w-5 text-brick" /> Email address — to be added</li>
        </ul>
        <div className="mt-8 flex gap-3">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-border text-deep transition-colors hover:bg-forest hover:text-cream"><s.icon className="h-4 w-4" /></a>
          ))}
        </div>
      </div>
      <form onSubmit={submit} noValidate className="reveal rounded-3xl bg-card p-8 shadow-[0_20px_60px_-30px] shadow-deep/30">
        {sent ? (
          <div className="flex min-h-80 flex-col items-center justify-center text-center" role="status">
            <CheckCircle2 className="h-12 w-12 text-forest" />
            <p className="mt-4 font-display text-2xl text-deep">Thank you — message received.</p>
            <p className="mt-2 text-sm text-muted-foreground">Demo form: messages are not yet delivered anywhere.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-forest underline">Send another</button>
          </div>
        ) : (
          <div className="space-y-4">
            {(["name", "email", "phone", "message"] as const).map((k) => (
              <label key={k} className="block text-sm font-medium capitalize text-deep">
                {k}{k === "phone" && <span className="text-muted-foreground"> (optional)</span>}
                {k === "message" ? (
                  <textarea rows={5} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-invalid={!!errors[k]} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring" />
                ) : (
                  <input type={k === "email" ? "email" : k === "phone" ? "tel" : "text"} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-invalid={!!errors[k]} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring" />
                )}
                {errors[k] && <span className="mt-1 block text-xs text-brick">{errors[k]}</span>}
              </label>
            ))}
            {Object.keys(errors).length > 0 && <p className="text-sm text-brick" role="alert">Please fix the highlighted fields.</p>}
            <button type="submit" className="w-full rounded-full bg-forest py-3.5 font-semibold text-cream hover:bg-deep">Send message</button>
          </div>
        )}
      </form>
    </section>
  );
}
