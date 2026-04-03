import React, { useRef, useState } from "react";

function Feedbackform() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) {
      nameRef.current.focus();
      return;
    }
    if (!formData.email.includes("@")) {
      emailRef.current.focus();
      return;
    }
    if (!formData.password) {
      passwordRef.current.focus();
      return;
    }
    console.log(formData);
    // setFormData("");
    // setFormData({
    //   name: "",
    //   email: "",
    //   password: "",
    // });

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="bg-gray-100 p-6 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <form
          className="flex flex-col items-center justify-center space-y-2 "
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            ref={nameRef}
            className="px-4 py-2 bg-gray-300 border rounded"
            placeholder="Name"
          />
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            ref={emailRef}
            className="px-4 py-2 bg-gray-300 border rounded"
            placeholder="Email"
          />
          <input
            type="text"
            name="password"
            value={formData.password}
            onChange={handleChange}
            ref={passwordRef}
            className="px-4 py-2 bg-gray-300 border rounded"
            placeholder="Password"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Feedbackform;
