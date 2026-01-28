function Button(props) {
  return (
    <button
      {...props}
      className="bg-indigo-400 text-white p-2 rounded-md hover:bg-indigo-600 transition"
    >
      {props.children}
    </button>
  );
}
export default Button;
