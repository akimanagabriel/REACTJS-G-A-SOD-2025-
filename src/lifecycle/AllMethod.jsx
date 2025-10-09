import React, { Component } from "react";

export default class AllMethod extends Component {
  // mount method
  componentDidMount() {
    console.log("Component is mounted to the DOM");
  }

  componentWillUnmount(){
    console.log("Component is un mounted to the DOM");
  }

  render() {
    return (
      <div>
        <p>hello L5 SOD</p>
      </div>
    );
  }
}
