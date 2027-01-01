"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import {
  ChoiceQuestion,
  GOOGLE_FORM_ACTION,
  GOOGLE_FORM_URL,
  OTHER_OPTION,
  Question,
  TextQuestion,
  otherFieldName,
  questionGroups,
  registration
} from "@/lib/registration";

const copy = registration.form;
const questions = questionGroups.flatMap((group) => group.questions);

type Errors = Record<string, string>;
type Status = "idle" | "sending" | "failed" | "sent";

const isChoice = (question: Question): question is ChoiceQuestion => question.kind === "radio" || question.kind === "checkbox";
const errorId = (name: string) => `${name}-error`;
const hintId = (name: string) => `${name}-hint`;

/** The answers as Google Forms expects them, without the questions left empty. */
function readAnswers(form: HTMLFormElement) {
  const data = new FormData(form);
  const answers = new URLSearchParams();
  for (const { name } of questions) {
    const values = data.getAll(name).map((value) => String(value).trim()).filter(Boolean);
    values.forEach((value) => answers.append(name, value));
    if (values.includes(OTHER_OPTION)) {
      answers.append(otherFieldName(name), String(data.get(otherFieldName(name)) ?? "").trim());
    }
  }
  return answers;
}

function findErrors(form: HTMLFormElement, answers: URLSearchParams) {
  const errors: Errors = {};
  for (const question of questions) {
    const { name, required } = question;
    if (required && !answers.has(name)) {
      errors[name] = isChoice(question) ? copy.errors.choice : copy.errors.text;
    } else if (answers.getAll(name).includes(OTHER_OPTION) && !answers.get(otherFieldName(name))) {
      errors[name] = copy.errors.other;
    } else if (question.kind === "email" && !(form.elements.namedItem(name) as HTMLInputElement).validity.valid) {
      errors[name] = copy.errors.email;
    }
  }
  return errors;
}

function describedBy(question: Question, error?: string) {
  return [question.hint && hintId(question.name), error && errorId(question.name)].filter(Boolean).join(" ") || undefined;
}

function QuestionLabel({ question }: { question: Question }) {
  return (
    <>
      {question.label}
      {question.required && <span aria-hidden="true" className="text-red-700"> *</span>}
    </>
  );
}

function QuestionNotes({ question, error }: { question: Question; error?: string }) {
  return (
    <>
      {question.hint && <p id={hintId(question.name)} className="mt-1 text-sm text-stone-600">{question.hint}</p>}
      {error && <p id={errorId(question.name)} className="mt-1 text-sm font-medium text-red-700">{error}</p>}
    </>
  );
}

function TextField({ question, error }: { question: TextQuestion; error?: string }) {
  const field = {
    id: question.name,
    name: question.name,
    "aria-required": question.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy(question, error),
    className: "form-field mt-2"
  };

  return (
    <div>
      <label htmlFor={question.name} className="font-semibold"><QuestionLabel question={question} /></label>
      <QuestionNotes question={question} error={error} />
      {question.kind === "textarea"
        ? <textarea {...field} rows={4} />
        : <input {...field} type={question.kind} autoComplete={question.autoComplete} />}
    </div>
  );
}

function ChoiceField({ question, error, onClear }: { question: ChoiceQuestion; error?: string; onClear: () => void }) {
  const { kind, name, options, hasOther, required } = question;
  const otherRef = useRef<HTMLInputElement>(null);

  return (
    <fieldset aria-describedby={describedBy(question, error)}>
      <legend className="font-semibold"><QuestionLabel question={question} /></legend>
      <QuestionNotes question={question} error={error} />
      <div className={`mt-3 grid gap-2.5 ${options.length > 1 ? "md:grid-cols-2" : ""}`}>
        {options.map((option) => (
          <label key={option} className="form-choice" data-invalid={error ? "" : undefined}>
            <input type={kind} name={name} value={option} />
            <span>{option}</span>
          </label>
        ))}
        {hasOther && (
          <div className="form-choice md:col-span-2" data-invalid={error ? "" : undefined}>
            <label className="flex shrink-0 cursor-pointer items-center gap-3">
              <input ref={otherRef} type={kind} name={name} value={OTHER_OPTION} />
              <span>{copy.other}</span>
            </label>
            <input
              type="text"
              name={otherFieldName(name)}
              aria-label={`${question.label} ${copy.other}`}
              className="form-other"
              // Writing an answer also chooses "Other"
              onInput={(event) => {
                if (event.currentTarget.value && otherRef.current) otherRef.current.checked = true;
              }}
            />
          </div>
        )}
      </div>
      {kind === "radio" && !required && (
        <button type="button" onClick={onClear} className="mt-3 cursor-pointer text-sm font-medium text-gold-ink underline underline-offset-4">
          {copy.clear}
        </button>
      )}
    </fieldset>
  );
}

export function RegistrationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const answers = readAnswers(form);
    const found = findErrors(form, answers);
    setErrors(found);
    const firstInvalid = questions.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      // Google does not let other sites read its reply ("no-cors"), so only a failed connection is
      // noticed here. That is why the checks above have to match the rules of the Google Form.
      await fetch(GOOGLE_FORM_ACTION, { method: "POST", mode: "no-cors", body: answers });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  // The message under a question goes away as soon as its answer changes
  const handleChange = (event: React.FormEvent<HTMLFormElement>) => {
    const field = (event.target as HTMLInputElement).name;
    const name = questions.find((question) => field === question.name || field === otherFieldName(question.name))?.name;
    if (name && errors[name]) setErrors((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== name)));
  };

  const clearChoice = (name: string) => {
    formRef.current?.querySelectorAll<HTMLInputElement>(`[name="${name}"]`).forEach((input) => { input.checked = false; });
  };

  if (status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="sand-card-inset mx-auto max-w-3xl scroll-mt-32 p-8 text-center outline-none sm:p-12">
        <CircleCheck aria-hidden="true" className="mx-auto h-12 w-12 text-gold-ink" />
        <h2 className="mt-5 font-serif text-3xl font-normal">{registration.success.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-stone-600">{registration.success.text}</p>
        <Link href="/" className="btn-amber-arrow mt-8">
          <span className="btn-text">{registration.success.home}</span>
          <span className="btn-arrow-box"><ArrowUpRight className="h-4 w-4" /></span>
        </Link>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} onChange={handleChange} className="mx-auto max-w-4xl space-y-6">
      {questionGroups.map((group) => (
        <section key={group.title} aria-label={group.title} className="sand-card-inset p-5 sm:p-8">
          <h3 className="font-serif text-2xl font-normal text-gold-ink">{group.title}</h3>
          <div className="mt-6 space-y-8">
            {group.questions.map((question) => isChoice(question)
              ? <ChoiceField key={question.name} question={question} error={errors[question.name]} onClear={() => clearChoice(question.name)} />
              : <TextField key={question.name} question={question} error={errors[question.name]} />)}
          </div>
        </section>
      ))}

      <div className="flex flex-col items-center gap-4 pt-4 text-center">
        <div role="alert" className="font-medium text-red-700">
          {Object.keys(errors).length > 0 && <p>{copy.errors.summary}</p>}
          {status === "failed" && (
            <p>
              {copy.errors.network}{" "}
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{copy.errors.networkLink}</a>.
            </p>
          )}
        </div>
        <button type="submit" disabled={status === "sending"} className="btn-amber-arrow btn-lg disabled:cursor-wait disabled:opacity-70">
          <span className="btn-text">{status === "sending" ? copy.sending : copy.submit}</span>
          <span className="btn-arrow-box"><ArrowUpRight className="h-5 w-5" /></span>
        </button>
        <p className="text-sm text-stone-600">{copy.privacy}</p>
      </div>
    </form>
  );
}
