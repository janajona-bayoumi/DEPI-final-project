export default function FormField({ formik, name, label, type = "text" }) {
  const hasError = formik.touched[name] && formik.errors[name];

  return (
    <div className="form-floating mb-3">
      <input
        type={type}
        id={name}
        name={name}
        placeholder={label}
        className={"form-control" + (hasError ? " is-invalid" : "")}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      <label htmlFor={name}>{label}</label>
      {hasError && (
        <div className="invalid-feedback d-block">{formik.errors[name]}</div>
      )}
    </div>
  );
}
