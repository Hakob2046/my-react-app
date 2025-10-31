import React from "react";
import { SubmitHandler,  useForm, FieldValues } from "react-hook-form";
import type { UserData,ContactFormHookFormProps } from "./type";
import "./ContactFormHookForm.css";


const ContactFormHookForm: React.FC<ContactFormHookFormProps> = ({title,buttonText,btReset}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit: SubmitHandler<UserData> = (data) => {
    console.log(data);
    alert(`Thanks, ${data.name}!`);
    reset();
  };

  return (
    <div className="contact-form-hook">
      <h2>{title}</h2>
      <form onSubmit={handleSubmit(onSubmit as SubmitHandler<FieldValues>)}>
        <input {...register("name", { required: "Name is required" })} placeholder="Name" />
        {errors.name && <p className="error-message">{errors.name.message as string}</p>}

        <input
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          })}
          placeholder="Email"
        />
        {errors.email && <p className="error-message">{errors.email.message as string}</p>}

        <textarea {...register("message", { required: "Message is required" })} placeholder="Message" />
        {errors.message && <p className="error-message">{errors.message.message as string}</p>}

        <div className="button-group">
          <button type="submit">{buttonText}</button>
          <button type="button" onClick={() => reset()}>
           {btReset}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactFormHookForm;
