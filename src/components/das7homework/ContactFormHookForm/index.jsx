import React from "react";
import { useForm } from "react-hook-form";
import "./ContactFormHookForm.css";

const ContactFormHookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert(`Thanks, ${data.name}!`);
    reset();
  };

  return (
    <div className="contact-form-hook">
      <h2>Contact Form (react-hook-form)</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name", { required: "Name is required" })} placeholder="Name" />
        {errors.name && <p className="error-message">{errors.name.message}</p>}

        <input
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          })}
          placeholder="Email"
        />
        {errors.email && <p className="error-message">{errors.email.message}</p>}

        <textarea {...register("message", { required: "Message is required" })} placeholder="Message" />
        {errors.message && <p className="error-message">{errors.message.message}</p>}

        <div className="button-group">
          <button type="submit">Submit</button>
          <button type="button" onClick={() => reset()}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactFormHookForm;
