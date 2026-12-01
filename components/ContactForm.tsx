"use client";

import { useState } from "react";
import { contactMethods, services } from "@/lib/site";
import styles from "./ContactForm.module.css";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({ id = "quote" }: { id?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [delivered, setDelivered] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        errors?: Record<string, string>;
        error?: string;
      };

      if (!response.ok || !json.ok) {
        setStatus("error");
        setErrors(json.errors || { form: json.error || "Please call us and we will take it from here." });
        return;
      }

      setDelivered(Boolean(json.delivered));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrors({ form: "We could not send that. Please call (502) 817-3915." });
    }
  }

  function invalid(name: string) {
    return errors[name] ? styles.invalid : undefined;
  }

  return (
    <form id={id} className={styles.form} onSubmit={onSubmit} noValidate={false} aria-busy={status === "submitting"}>
      {status === "success" ? (
        <p className={styles.success} role="status">
          Thank you. We have your request and will follow up by the method you chose.
          {delivered
            ? ""
            : " Email delivery is not configured on this demo, so the request was recorded in the server log rather than sent."}
        </p>
      ) : null}
      {errors.form ? (
        <p className={styles.alert} role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className={styles.row}>
        <label className={styles.field}>
          <span>Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={invalid("name")}
          />
          {errors.name ? (
            <span className={styles.error} id={`${id}-name-error`}>
              {errors.name}
            </span>
          ) : null}
        </label>
        <label className={styles.field}>
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            maxLength={30}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            className={invalid("phone")}
          />
          {errors.phone ? (
            <span className={styles.error} id={`${id}-phone-error`}>
              {errors.phone}
            </span>
          ) : null}
        </label>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={120}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={invalid("email")}
          />
          {errors.email ? (
            <span className={styles.error} id={`${id}-email-error`}>
              {errors.email}
            </span>
          ) : null}
        </label>
        <label className={styles.field}>
          <span>Service</span>
          <select
            name="service"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${id}-service-error` : undefined}
            className={invalid("service")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service ? (
            <span className={styles.error} id={`${id}-service-error`}>
              {errors.service}
            </span>
          ) : null}
        </label>
      </div>

      <fieldset className={styles.radios}>
        <legend className={styles.legend}>Preferred contact method</legend>
        {contactMethods.map((method) => (
          <label key={method} className={styles.choice}>
            <input type="radio" name="contactMethod" value={method} required />
            {method}
          </label>
        ))}
        {errors.contactMethod ? <span className={styles.error}>{errors.contactMethod}</span> : null}
      </fieldset>

      <label className={styles.field}>
        <span>Message</span>
        <textarea
          name="message"
          required
          maxLength={4000}
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={invalid("message")}
        />
        {errors.message ? (
          <span className={styles.error} id={`${id}-message-error`}>
            {errors.message}
          </span>
        ) : null}
      </label>

      <div className={styles.hp} aria-hidden="true">
        <label>
          Company website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <button className={styles.submit} type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Request a quote"}
      </button>
      <p className={styles.privacy}>
        We use this only to reply to your request. If the form will not send, call (502) 817-3915.
      </p>
    </form>
  );
}
