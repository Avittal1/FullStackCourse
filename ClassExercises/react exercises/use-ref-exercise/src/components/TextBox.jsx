export default function TextBox({ inputRef, placeholder = "Enter value..." }) {
  return (
    <input
      ref={inputRef}
      type="text"
      placeholder={placeholder}
      className="text-input"
    />
  );
}