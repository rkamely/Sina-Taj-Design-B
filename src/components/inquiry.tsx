"use client";

import {useRef, useState} from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {X} from "lucide-react";

const inquirySchema = z.object({
  name:z.string().trim().min(2,"Enter your name."),
  email:z.email("Enter a valid email address."),
  message:z.string().trim().min(12,"Add a few details about your plans."),
});

type Inquiry = z.infer<typeof inquirySchema>;

export function InquiryButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft,setDraft] = useState<Inquiry>();
  const {register,handleSubmit,setError,formState:{errors}} = useForm<Inquiry>();
  const submit = handleSubmit((values) => {
    const result = inquirySchema.safeParse(values);
    if(result.success) {
      setDraft(result.data);
      return;
    }
    for (const issue of result.error.issues) {
      setError(issue.path[0] as keyof Inquiry,{message:issue.message},{shouldFocus:true});
    }
  });
  return <>
    <button type="button" className="button light" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Start a Conversation</button>
    <dialog ref={dialog} className="inquiry-dialog" aria-labelledby="inquiry-title" data-lenis-prevent>
      <button type="button" className="icon-btn dialog-close" aria-label="Close inquiry" onClick={()=>dialog.current?.close()}><X/></button>
      <div className="dialog-copy">
        <p className="eyebrow">Alder &amp; Vale</p>
        <h3 id="inquiry-title">Tell us about your plans.</h3>
        {draft ? <div className="inquiry-result" role="status">
          <p>Your inquiry draft is ready. This prototype keeps it in this tab.</p>
          <p><strong>{draft.name}</strong> · {draft.email}</p>
          <p>{draft.message}</p>
          <button className="button bordered" type="button" onClick={()=>setDraft(undefined)}>Edit draft</button>
        </div> : <form className="inquiry-form" onSubmit={submit} noValidate>
          <label htmlFor="inquiry-name">Name</label>
          <input id="inquiry-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name?"name-error":undefined} {...register("name")}/>
          {errors.name && <p id="name-error" role="alert">{errors.name.message}</p>}
          <label htmlFor="inquiry-email">Email</label>
          <input id="inquiry-email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email?"email-error":undefined} {...register("email")}/>
          {errors.email && <p id="email-error" role="alert">{errors.email.message}</p>}
          <label htmlFor="inquiry-message">What are you looking for?</label>
          <textarea id="inquiry-message" rows={3} aria-invalid={!!errors.message} aria-describedby={errors.message?"message-error":undefined} {...register("message")}/>
          {errors.message && <p id="message-error" role="alert">{errors.message.message}</p>}
          <button type="submit" className="button solid">Preview Inquiry</button>
        </form>}
      </div>
    </dialog>
  </>;
}
