/* eslint-disable react-hooks/incompatible-library */
import { useState } from "react";
import { useForm } from "react-hook-form";
import { DisplayData } from "../DisplayData/DisplayData";
import styles from "./RegistrationForm.module.css";

export interface InputForm {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
  birthday: string;
  gender: "male" | "female";
  phone: number;
}

export const RegistrationForm = () => {
  const [submitData, setSubmitData] = useState<InputForm | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<InputForm>();

  const onSubmit = (data: InputForm) => {
    setSubmitData(data);
    console.log(data);
  };

  const passwordValue = watch("password");

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.item}>
          <label className={styles.title}>User name</label>
          <input
            className={styles.input}
            {...register("userName", { required: true })}
            placeholder="User name"
          />
        </div>
        <div className={styles.item}>
          <label className={styles.title}>Email</label>
          <input
            className={styles.input}
            {...register("email", {
              required: "Email must have",
              pattern: {
                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/,
                message: "Enter correct email",
              },
            })}
            placeholder="Email"
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>
        <div className={styles.item}>
          <label className={styles.title}>Password</label>
          <input
            className={styles.input}
            {...register("password", {
              required: true,
              minLength: {
                value: 6,
                message: "Minimum 6 symbols",
              },
              validate: (value) =>
                /[A-Z]/.test(value) ||
                "The password must contain one capital letter.",
            })}
            placeholder="Password"
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
        </div>
        <div className={styles.item}>
          <label className={styles.title}>Confirm password</label>
          <input
            className={styles.input}
            type="password"
            {...register("confirmPassword", {
              required: true,
              validate: (value) =>
                value === passwordValue || "the passwords don't match",
            })}
          />
          {errors.confirmPassword && (
            <p style={{ color: "red" }}>{errors.confirmPassword.message}</p>
          )}
        </div>
        <div className={styles.item}>
          <label className={styles.title}>Phone Number</label>
          <input
            className={styles.input}
            type="tel"
            placeholder="+375291111111"
            {...register("phone", {
              required: "Enter phone number",
              pattern: {
                value: /^\+375(25|29|33|44)\d{7}$/,
                message: "Invalid number format",
              },
            })}
          />
          {errors.phone && (
            <p style={{ color: "red" }}>{errors.phone.message}</p>
          )}
        </div>
        <div className={styles.item}>
          <label className={styles.title}>Data birthday</label>
          <input
            className={styles.input}
            type="date"
            {...register("birthday", {
              required: true,
              validate: (value) =>
                new Date(value) <= new Date() ||
                "The date cannot be in the future",
            })}
          />
        </div>
        <div className={styles.item}>
          <label className={styles.title}>Gender</label>
          <select
            className={styles.input}
            {...register("gender", { required: "Choose gender" })}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <button className={styles.btn} type="submit">
          Registration
        </button>
      </form>
      {submitData && (
        <DisplayData data={submitData} onClose={() => setSubmitData(null)} />
      )}
    </div>
  );
};
