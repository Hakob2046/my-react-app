import { FieldError, FieldErrorsImpl, Merge} from "react-hook-form";

export type UserData = {
  name: string;
  email: string;
  message: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined;
}

export type ContactFormHookFormProps={
  title:string;
  buttonText:string;
  btReset?:string;
}