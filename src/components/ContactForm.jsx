import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner, FaUser, FaEnvelope, FaTag } from "react-icons/fa";
import { personalInfo } from "../data/personalInfo";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: ""
  });

  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.botcheck) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields (Name, Email, and Message).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`,
          message: formData.message.trim(),
          botcheck: formData.botcheck
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "", botcheck: "" });
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || `Email service unavailable (${response.status}). Please reach out directly via email.`
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error while sending message. Please try again or email directly.");
    }
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="contact-success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="surface-card rounded-2xl p-6 sm:p-8 text-center space-y-4 border-emerald-500/30"
          >
            <FaCheckCircle className="text-emerald-400 text-4xl mx-auto" />
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Message Sent!</h4>
              <p className="text-sm text-slate-600 dark:text-[#A7AEC4] mt-1 max-w-md mx-auto">
                Thank you for reaching out. Your inquiry has been delivered to my inbox and I will reply promptly.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="px-5 py-2.5 rounded-full text-xs font-semibold text-white btn-gradient-primary"
              >
                Send Another Message
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="px-4 py-2.5 rounded-full text-xs font-semibold text-slate-800 dark:text-white btn-glass-outline"
              >
                Open Email Client
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-3.5"
            noValidate
          >
            {/* Spam Honeypot */}
            <input
              type="checkbox"
              name="botcheck"
              checked={Boolean(formData.botcheck)}
              onChange={handleChange}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {status === "error" && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 dark:text-rose-300 text-xs flex items-start gap-2.5"
              >
                <FaExclamationCircle className="text-sm shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* 2-Column Row: Your Name + Your Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="relative">
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#A7AEC4] text-xs pointer-events-none" />
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  disabled={status === "loading"}
                  className="w-full pl-9 pr-4 py-3 rounded-xl surface-card text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#A7AEC4] focus:outline-none focus:border-[#853BFF] transition"
                />
              </div>

              <div className="relative">
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#A7AEC4] text-xs pointer-events-none" />
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  disabled={status === "loading"}
                  className="w-full pl-9 pr-4 py-3 rounded-xl surface-card text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#A7AEC4] focus:outline-none focus:border-[#853BFF] transition"
                />
              </div>
            </div>

            {/* Subject Row */}
            <div className="relative">
              <label htmlFor="contact-subject" className="sr-only">
                Subject
              </label>
              <FaTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#A7AEC4] text-xs pointer-events-none" />
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                disabled={status === "loading"}
                className="w-full pl-9 pr-4 py-3 rounded-xl surface-card text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#A7AEC4] focus:outline-none focus:border-[#853BFF] transition"
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message..."
                disabled={status === "loading"}
                className="w-full p-3.5 rounded-xl surface-card text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#A7AEC4] focus:outline-none focus:border-[#853BFF] transition resize-none"
              />
            </div>

            {/* Right-aligned Send Message CTA */}
            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full text-sm font-semibold text-white btn-gradient-primary disabled:opacity-60 active:scale-95"
              >
                {status === "loading" ? (
                  <>
                    <FaSpinner className="animate-spin text-sm" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FaPaperPlane className="text-xs" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
