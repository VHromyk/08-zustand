"use client";

import { useActionState, useId, type ChangeEvent } from "react";
import * as Yup from "yup";
import css from "./NoteForm.module.css";
import type { NoteData } from "@/types/note";
import { useNoteStore } from "@/lib/store/noteStore";
import useCreateNote from "@/hooks/useCreateNote";
import { useRouter } from "next/navigation";

export const NOTE_TAGS = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
] as const;

const NoteFormSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title is too long")
    .required("Title is required"),
  content: Yup.string().max(500, "Content is too long"),
  tag: Yup.string().oneOf(NOTE_TAGS, "Invalid tag").required("Tag is required"),
});

type FormErrors = Partial<Record<keyof NoteData, string>>;

const NoteForm = () => {
  const router = useRouter();
  const { mutate: createNote } = useCreateNote({
    onSuccess: () => router.push("/notes/filter/all"),
  });

  const fieldId = useId();
  const draft = useNoteStore((s) => s);
  const setDraft = useNoteStore((s) => s.setDraft);
  const clearDraft = useNoteStore((s) => s.clearDraft);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setDraft({ [e.target.name]: e.target.value });
  };

  const submitAction = async (
    _prev: FormErrors,
    formData: FormData,
  ): Promise<FormErrors> => {
    const values = {
      title: String(formData.get("title") ?? ""),
      content: String(formData.get("content") ?? ""),
      tag: String(formData.get("tag") ?? ""),
    } as NoteData;

    try {
      await NoteFormSchema.validate(values, { abortEarly: false });
    } catch (err) {
      if (err instanceof Yup.ValidationError) {
        return Object.fromEntries(
          err.inner.map((e) => [e.path, e.message]),
        ) as FormErrors;
      }
      throw err;
    }

    await createNote(values);
    clearDraft();
    return {};
  };

  const [errors, formAction, isPending] = useActionState(submitAction, {});

  return (
    <form action={formAction} className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-title`}>Title</label>
        <input
          type="text"
          name="title"
          id={`${fieldId}-title`}
          className={css.input}
          value={draft.title}
          onChange={handleChange}
        />
        {errors.title && <span className={css.error}>{errors.title}</span>}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-content`}>Content</label>
        <textarea
          name="content"
          id={`${fieldId}-content`}
          rows={8}
          className={css.textarea}
          value={draft.content}
          onChange={handleChange}
        />
        {errors.content && <span className={css.error}>{errors.content}</span>}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-tag`}>Tag</label>
        <select
          name="tag"
          id={`${fieldId}-tag`}
          className={css.select}
          value={draft.tag}
          onChange={handleChange}
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
        {errors.tag && <span className={css.error}>{errors.tag}</span>}
      </div>

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={() => router.back()}
        >
          Cancel
        </button>
        <button type="submit" className={css.submitButton} disabled={isPending}>
          {isPending ? "Creating..." : "Create note"}
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
