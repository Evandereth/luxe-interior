import { useState } from "react";
import { sandHouse } from "../imageAssets";
import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";

const TYPES = ["Residential", "Hospitality", "Commercial", "Bespoke furniture"];
const empty = { name: "", email: "", type: TYPES[0], message: "" };

export default function Consultation() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      // Point this at your own endpoint (e.g. a PHP mail script on cPanel)
      const res = await fetch("/send-mail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full border-0 border-b bg-transparent py-3 text-[17px] text-ink outline-none transition-colors duration-300 placeholder:text-mute/50 focus:border-bronze";

  return (
    <section id="consultation" className="px-3 pb-20 sm:px-6 lg:px-20 lg:pb-32">
      <Reveal className="grid overflow-hidden bg-white shadow-[0_40px_90px_-30px_rgba(90,60,30,0.3)] lg:min-h-[760px] lg:grid-cols-2">
        <div className="relative hidden overflow-hidden lg:block">
          <img src={sandHouse} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2500ms] ease-out hover:scale-105" />
        </div>

        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-20 lg:py-20">
          {status === "sent" ? (
            <div className="animate-fade-up text-center">
              <span className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full border border-bronze text-bronze">
                <CheckIcon width={34} height={34} strokeWidth={1.6} />
              </span>
              <h2 className="mb-3 text-4xl lg:text-5xl">Thank you.</h2>
              <p className="mx-auto max-w-sm leading-relaxed text-mute">
                We have received your message and will return with a tailored proposal within two working days.
              </p>
              <button onClick={() => setStatus("idle")} className="btn btn-outline mt-8">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="mb-3 text-4xl leading-[1.08] lg:text-[52px]">Start your project.</h2>
              <p className="mb-9 leading-relaxed text-mute">
                Tell us about your space and we will return with a tailored proposal within two working days.
              </p>

              <div className="mb-6">
                <label htmlFor="name" className="mb-1 block text-[13px] text-mute">Full name</label>
                <input id="name" value={form.name} onChange={set("name")} placeholder="Your name" className={`${field} ${errors.name ? "border-red-400" : "border-hair"}`} />
                {errors.name && <p className="mt-1 text-[13px] text-red-500">{errors.name}</p>}
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="mb-1 block text-[13px] text-mute">Email address</label>
                <input id="email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={`${field} ${errors.email ? "border-red-400" : "border-hair"}`} />
                {errors.email && <p className="mt-1 text-[13px] text-red-500">{errors.email}</p>}
              </div>

              <div className="mb-6">
                <label htmlFor="type" className="mb-1 block text-[13px] text-mute">Project type</label>
                <select id="type" value={form.type} onChange={set("type")} className={`${field} border-hair`}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="mb-1 block text-[13px] text-mute">Tell us about your space</label>
                <textarea id="message" rows={3} value={form.message} onChange={set("message")} placeholder="A few words about your vision" className={`${field} resize-none border-hair`} />
              </div>

              <button type="submit" disabled={status === "sending"} className="btn btn-gold disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Request a Consultation"}
              </button>
              {status === "error" && (
                <p className="mt-4 text-sm text-red-500">Something went wrong. Please try again or email hello@elanluxe.com.</p>
              )}
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}