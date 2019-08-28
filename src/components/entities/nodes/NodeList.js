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
      {nodes.map(node => {
        return (
          <div key={node.nid[0].value}>
            <Fragment>
              {node.field_image.map(imgValue => (
                <div key={imgValue.target_uuid}>
                  <img src={imgValue.url} />
                </div>
              ))}
            </Fragment>
            <Fragment>
              {node.title.map(titleValue => (
                <div key={titleValue.value}>
                  <h3>{titleValue.value}</h3>
                </div>
              ))}
            </Fragment>
            <Fragment>
              {node.body.map(bodyValue => (
                <div key={bodyValue.value}>
                  <p dangerouslySetInnerHTML={{__html: bodyValue.value}} />
                </div>
              ))}
            </Fragment>
            <Fragment>
              {node.nid.map(nidValue => (
                <div key={nidValue.value}>
                  <p>Nid: {nidValue.value}</p>
                </div>
              ))}
            </Fragment>
          </div>
        );
      })}
    </Fragment>
  );
};

export default NodeList;
