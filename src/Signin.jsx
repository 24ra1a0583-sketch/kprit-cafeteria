import React from "react"; // Used to import the React library.
import { useForm } from "react-hook-form"; // Used to manage form data and validation.
import "./Signin.css"; // Used to import CSS styles for the Signin page.
import { useNavigate } from "react-router-dom"; // Used to navigate between different pages.

function Signin() { // Used to create a Signin functional component.

  const { register, handleSubmit, reset } = useForm(); // Used to register input fields, handle form submission and reset the form.

  let navigate = useNavigate(); // Used to navigate from one page to another.

  let registerLogics = (userdata) => { // Used to create a function that receives the registered user details.

    let users = JSON.parse(localStorage.getItem("users")) || []; // Used to retrieve existing users from local storage or create an empty array.

    users.push(userdata); // Used to add the new user details to the users array.

    localStorage.setItem("users", JSON.stringify(users)); // Used to store the updated users array in local storage as a JSON string.

    alert("Registration successful!"); // Used to display a registration success message.

    reset(); // Used to clear all form input fields.

    navigate("/login"); // Used to navigate to the login page after successful registration.
  };

  return ( // Used to return JSX content to display on the webpage.
    <div className="signin-container"> {/* Used to create the main registration page container. */}

      <div className="signin-card"> {/* Used to create a card for the registration form. */}

        <h2>Create Account</h2> {/* Used to display the registration heading. */}

        <p className="signin-subtitle"> {/* Used to display a subtitle below the heading. */}
          Register to get started
        </p>

        <form onSubmit={handleSubmit(registerLogics)}> {/* Used to submit the form and call registerLogics after validation. */}

          <input
            type="text" // Used to accept the username as text.
            placeholder="Enter User Name" // Used to display a hint inside the input field.
            {...register("name", { required: true })} // Used to register the name field and make it mandatory.
          />

          <input
            type="password" // Used to accept a password and hide its characters.
            placeholder="Enter Password" // Used to display a password hint.
            {...register("password", { required: true })} // Used to register the password field and make it mandatory.
          />

          <input
            type="email" // Used to accept an email address.
            placeholder="Enter Email Address" // Used to display an email hint.
            {...register("email", { required: true })} // Used to register the email field and make it mandatory.
          />

          <input
            type="tel" // Used to accept a telephone number.
            placeholder="Enter 10 Digit Phone Number" // Used to display a phone number hint.
            maxLength={10} // Used to restrict the input to a maximum of 10 characters.
            {...register("phone", { // Used to register the phone number field.
              required: true, // Used to make the phone number field mandatory.
              pattern: { // Used to apply a pattern validation to the phone number.
                value: /^[0-9]{10}$/, // Used to allow exactly 10 digits from 0 to 9.
                message: "Phone number must be exactly 10 digits" // Used to display an error message when the phone number is invalid.
              }
            })}
          />

          <button type="submit" className="register-btn"> {/* Used to create a registration button that submits the form. */}
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default Signin; // Used to export the Signin component so it can be imported into other files.