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
      <div className="row">
        {nodes.map(item => (
          <div key={item.uuid[0].value} className="col l12">
            <h4>{item.title[0].value}</h4>
              {item.field_image[0] && !!item.field_image[0] && (
                <img
                  src={item.field_image[0].url}
                  alt={item.field_image[0].alt}
                />
              )}
              <p dangerouslySetInnerHTML={{ __html: item.body[0].value }} />
              <small>
                <b>Type:</b> {item.type[0].target_id}
              </small>
              <hr style={{border: "0", borderTop: "1px solid #efefef"}} />
            </div>
        ))}
      </div>
    </Fragment>
  );
};

export default NodeList;
