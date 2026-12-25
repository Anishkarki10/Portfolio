import { useState } from "react";

const EMAIL = "karkianish141@gmail.com";
const API = process.env.REACT_APP_API_BASE_URL;
const blank = { name: "", email: "", phone: "", message: "" };

export const Contact = () => {
  const [form, setForm] = useState(blank);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  // Without a mail server the form still works: it opens a filled-in draft.
  const openDraft = () => {
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus({
      ok: true,
      text: "A draft should now be open in your email app. Press send there to finish.",
    });
  };

  const send = async () => {
    setSending(true);
    setStatus(null);
    const [firstName, ...rest] = form.name.trim().split(/\s+/);
    try {
      const response = await fetch(`${API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(" "),
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      const result = await response.json();
      if (result.code !== 200) throw new Error(result.status);
      setForm(blank);
      setStatus({ ok: true, text: "Your message was sent." });
    } catch {
      setStatus({
        ok: false,
        text: `Your message wasn’t sent. It’s still in the form. Try again, or email ${EMAIL}.`,
      });
    } finally {
      setSending(false);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    if (API) send();
    else openDraft();
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-words">
        <h2 id="contact-title">Tell me what you need</h2>
        <p>A few lines about you and what the website should do is enough to start.</p>
        <a className="link" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>

      <form onSubmit={submit}>
        <label>
          Your name
          <input name="name" autoComplete="name" required value={form.name} onChange={update} />
        </label>
        {API && (
          <>
            <label>
              Your email
              <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} />
            </label>
            <label>
              Phone (optional)
              <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} />
            </label>
          </>
        )}
        <label>
          Message
          <textarea name="message" rows="5" required value={form.message} onChange={update} />
        </label>
        <button type="submit" className="button" disabled={sending}>
          {sending ? "Sending…" : API ? "Send message" : "Open email draft"}
        </button>
        <p className="form-status" role="status" data-error={status ? !status.ok : undefined}>
          {status?.text}
        </p>
      </form>
    </section>
  );
};
