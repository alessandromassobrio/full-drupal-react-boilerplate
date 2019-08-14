/**
 * Renders a list of nodes from view
 */

import React, { Fragment, useState, useEffect } from "react";
import config from "../../../config";
import axios from "axios";

const BASEURL = `${config.baseurl}`;
const VIEW = "nodeslist";
const ENDPOINT = `${BASEURL}${VIEW}?_format=json`;

const NodeList = () => {
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    loadNodes();
    // elsint-disable-next-line
  }, []);

  const loadNodes = async () => {
    const rsp = await axios.get(`${ENDPOINT}`, {
      mode: "cors"
    });

    setNodes(rsp.data);
  };

  return (
    <Fragment>
      {nodes.map(item => (
        <div key={item.uuid[0].value} className="row">
          <div className="col xl4 l4 m6 s12">
            <div
              className="card text-center"
              style={{ padding: "1px 15px 15px" }}
            >
              {/* Image here */}
              <h3>{item.title[0].value}</h3>
              <p dangerouslySetInnerHTML={{ __html: item.body[0].value }} />
              <small>
                <b>Type:</b> {item.type[0].target_id}
              </small>
            </div>
          </div>
        </div>
      ))}
    </Fragment>
  );
};

export default NodeList;
