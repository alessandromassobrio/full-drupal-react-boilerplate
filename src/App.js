import React from "react";
import NodeList from "./components/entities/nodes/NodeList";
import PropTypes from "prop-types";
import "./App.css";

const App = ({ title }) => {
  return (
    <div className="App">
      <h1>{title}</h1>
      <NodeList />
    </div>
  );
};

App.defaultProps = {
  title: "A fully decoupled Drupal 8 boilerplate"
};

App.propTypes = {
  title: PropTypes.string.isRequired
};

export default App;
