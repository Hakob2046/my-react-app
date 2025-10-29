import React from 'react';
import { useForm } from 'react-hook-form';

function MyFormwhithHook() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input type="text" placeholder="Անուն" {...register("firstName", { required: true })} />
      {errors.firstName && <p>Անունը պարտադիր է</p>}

      <input type="text" placeholder="Ազգանուն" {...register("lastName")} />
      <input type="email" placeholder='email' {...register('email')} />
      <input type="password" placeholder='password' {...register('password')} />
      <input type="number" placeholder='number' {...register('number')} />

      <button type="submit">Ուղարկել</button>
    </form>
  );
};
export default MyFormwhithHook;