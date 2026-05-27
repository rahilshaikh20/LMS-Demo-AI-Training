export default function Input({ label, id, type = 'text', name, value, onChange, required = false, rows, placeholder, disabled = false, autoComplete }) {
  const inputId = id || name

  if (type === 'textarea') {
    return (
      <div className="mb-4">
        <label htmlFor={inputId} className="label-upper mb-2 block text-zinc-400">
          {label}
        </label>
        <textarea
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          rows={rows || 5}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="input-forest resize-none !rounded-xl"
        />
      </div>
    )
  }

  return (
    <div className="mb-4">
      <label htmlFor={inputId} className="label-upper mb-2 block text-zinc-400">
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="input-forest"
      />
    </div>
  )
}
