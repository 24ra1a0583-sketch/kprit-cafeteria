import React from "react"; // Used to import the React library.
import { useForm } from "react-hook-form"; // Used to manage form data and validation.
import { useNavigate } from "react-router-dom"; // Used to navigate between different pages.
import "./Login.css"; // Used to import CSS styles for the Login component.

function Login() { // Used to create a Login functional component.

  let { register, handleSubmit } = useForm(); // Used to register input fields and handle form submission.

  let navigate = useNavigate(); // Used to navigate from one page to another.

  let loginLogics = (loginData) => { // Used to create a login function that receives user login details.

    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || []; // Used to retrieve registered users from local storage or return an empty array.

    const validUser = registeredUsers.find( // Used to find a registered user whose login details match.
      (user) => // Used to access each user in the registered users array.
        user.email === loginData.email && // Used to check whether the entered email matches the registered email.
        user.password === loginData.password // Used to check whether the entered password matches the registered password.
    );

    if (validUser) { // Used to check whether the entered login details are correct.

      localStorage.setItem( // Used to store the logged-in user's details in local storage.
        "loggedInUser", // Used as the key to store the logged-in user.
        JSON.stringify(validUser) // Used to convert the user object into a JSON string.
      );

      navigate("/home"); // Used to navigate to the home page after successful login.
      window.location.reload(); // Used to reload the webpage.
    } else { // Used to execute the code when the login details are incorrect.
      alert("Login Failed! Please check your credentials."); // Used to display a login failure message.
    }
  };

  let SigninLogics = () => { // Used to create a function for navigating to the registration page.
    navigate("/signin"); // Used to navigate to the Signin page.
  };

  return ( // Used to return JSX content to display on the webpage.
    <div className="login-container"> {/* Used to create the main login page container. */}

      <div className="login-card"> {/* Used to create a card for the login form. */}

        <h2>Welcome Back!</h2> {/* Used to display the login heading. */}

        <p className="subtitle"> {/* Used to display a subtitle below the heading. */}
          Login to continue your journey
        </p>

        <form onSubmit={handleSubmit(loginLogics)}> {/* Used to submit the form and call loginLogics with the entered details. */}

          <input
            type="email" // Used to accept an email address.
            placeholder="Email" // Used to display a hint inside the email input field.
            {...register("email", { required: true })} // Used to register the email field and make it mandatory.
          />

          <input
            type="password" // Used to accept a password and hide its characters.
            placeholder="Password" // Used to display a hint inside the password input field.
            {...register("password", { required: true })} // Used to register the password field and make it mandatory.
          />

          <button type="submit" className="login-btn"> {/* Used to create a login button that submits the form. */}
            Login
          </button>

        </form>

        <p className="signup-text"> {/* Used to display a message for new users. */}
          If you are new, please create an account:
        </p>

        <button
          type="button" // Used to create a normal button without submitting the form.
          className="signup-btn" // Used to apply CSS styles to the Sign Up button.
          onClick={SigninLogics} // Used to call SigninLogics when the button is clicked.
        >
          Sign Up
        </button>

      </div>

    </div>
  );
}

export default Login; // Used to export the Login component so it can be imported into other files.