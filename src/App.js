import logo from "./logo.svg";
import "./App.css";

import React, { Component } from "react";
import Profile from "./Profile"; // Child component
import Counter from "./Counter"; // Another child component

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showsProfile: true, // Boolean to toggle Profile
    };
  }

  toggleProfile = () => {
    this.setState({ showsProfile: !this.state.showsProfile });
  };

  render() {
    const person = {
      fullName: "Arya Stark",
      bio: "A skilled warrior from House Stark.",
      imgSrc:
        "https://upload.wikimedia.org/wikipedia/en/3/39/Arya_Stark-Maisie_Williams.jpg",
      profession: "Assassin",
    };

    return (
      <div style={{ textAlign: "center" }}>
        <h1>React App with Multiple Components</h1>

        {/* Button to toggle Profile */}
        <button onClick={this.toggleProfile}>
          {this.state.showsProfile ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Conditional rendering of Profile component */}
        {this.state.showsProfile && <Profile {...person} />}

        {/* Counter component */}
        <Counter />
      </div>
    );
  }
}

export default App;
