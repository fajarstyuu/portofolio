"use client";

import { useState, FormEvent } from "react";

type FormState = "idle" | "sending" | "sent" | "error";

export default function ContactFormSection() {
    const [form, setForm] = useState({ name: "", subject: "", message: "" });
    const [state, setState] = useState<FormState>("idle");

    const isValid =
        form.name.trim().length > 0 &&
        form.subject.trim().length > 0 &&
        form.message.trim().length > 0;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!isValid) return;

        setState("sending");

        /* Build mailto link — works on static sites without a backend */
        const to = "rizkyfsatriya@gmail.com";
        const subject = encodeURIComponent(`[Portfolio] ${form.subject} — from ${form.name}`);
        const body = encodeURIComponent(
            `Hi Rizky,\n\n${form.message}\n\n— ${form.name}`
        );

        const mailtoHref = `mailto:${to}?subject=${subject}&body=${body}`;

        /* Open mail client, then show "sent" state */
        window.location.href = mailtoHref;
        setTimeout(() => {
            setState("sent");
            setForm({ name: "", subject: "", message: "" });
        }, 800);
    };

    return (
        <section
            id="contact-form"
            className="relative bg-transparent py-6 sm:py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center pb-16 sm:pb-24"
        >
            <div className="w-full max-w-6xl bg-[#141010]/95 border border-white/[0.08] backdrop-blur-sm px-6 sm:px-10 lg:px-16 py-14 sm:py-20">

                {/* Header */}
                <div className="mb-10 sm:mb-12">
                    <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-3">
                        [*] Section 04
                    </p>
                    <h2 className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-3">
                        Send me a message.
                    </h2>
                    <p className="font-mono text-sm text-white/50 w-full leading-relaxed">
                        Fill in the form — your default mail client will open pre-filled and ready to send.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5 w-full"
                    noValidate
                >
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="cf-name"
                            className="font-mono text-xs text-white/30 uppercase tracking-widest"
                        >
                            From
                        </label>
                        <input
                            id="cf-name"
                            type="text"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                            className="font-mono text-sm text-white bg-white/[0.03] border border-white/10 px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-150"
                            disabled={state === "sending" || state === "sent"}
                            autoComplete="name"
                        />
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="cf-subject"
                            className="font-mono text-xs text-white/30 uppercase tracking-widest"
                        >
                            Subject
                        </label>
                        <input
                            id="cf-subject"
                            type="text"
                            placeholder="What's this about?"
                            value={form.subject}
                            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                            className="font-mono text-sm text-white bg-white/[0.03] border border-white/10 px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-150"
                            disabled={state === "sending" || state === "sent"}
                        />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="cf-message"
                            className="font-mono text-xs text-white/30 uppercase tracking-widest"
                        >
                            Message
                        </label>
                        <textarea
                            id="cf-message"
                            rows={6}
                            placeholder="Write your message here..."
                            value={form.message}
                            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                            className="font-mono text-sm text-white bg-white/[0.03] border border-white/10 px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-150 resize-none"
                            disabled={state === "sending" || state === "sent"}
                        />
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col md:flex-row items-center gap-4 pt-1">
                        <button
                            type="submit"
                            disabled={!isValid || state === "sending" || state === "sent"}
                            className="font-mono w-full md:w-auto text-sm border border-white/80 text-white px-6 py-3 hover:bg-white hover:text-black transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-white inline-flex items-center gap-2"
                        >
                            {state === "sending" ? (
                                <>
                                    <span className="inline-block w-3 h-3 border border-white/60 border-t-transparent rounded-full animate-spin" />
                                    Opening mail client...
                                </>
                            ) : state === "sent" ? (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Ready to send ↗
                                </>
                            ) : (
                                "Send message ↗"
                            )}
                        </button>

                        {state === "sent" && (
                            <span className="font-mono text-xs text-white/40">
                                Mail client opened — hit send from there.
                            </span>
                        )}
                    </div>
                </form>

                {/* Footer note */}
                <p className="font-mono text-xs text-white/20 mt-8 max-w-lg">
                    $ mail &rarr; rizkyfsatriya@gmail.com — no backend, no tracking, just your mail client.
                </p>

            </div>
        </section>
    );
}
