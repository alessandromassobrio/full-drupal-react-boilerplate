import React, { useEffect } from "react";
import NodeList from "./components/entities/nodes/NodeList";
import PropTypes from "prop-types";
import Navbar from "./components/layout/Navbar";
import "materialize-css/dist/css/materialize.min.css";
import M from "materialize-css/dist/js/materialize";
import { BrowserRouter as Router } from "react-router-dom";
import "./App.css";

const App = ({ title }) => {
  useEffect(() => {
    M.AutoInit();
  });

  return (
    <Router>
      <div className="App">
        <Navbar />
        <div id="content" className="container">
          <h1>{title}</h1>
          <NodeList />
        </div>
      </div>
    </Router>
  );
};

App.defaultProps = {
  title: "A fully decoupled Drupal 8 + React boilerplate"
};

App.propTypes = {
  title: PropTypes.string.isRequired
};

export default App;
