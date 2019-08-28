/**
 * Renders the Site Logo from custom block content
 */

import React, { Fragment, useState, useEffect } from "react";
import axios from "axios";
import config from "../../../config";

const BASEURL = `${config.baseurl}`;
const ENTITY = "block";
const ID = 2;
const ENDPOINT = `${BASEURL}${ENTITY}/${ID}?_format=json`;
const BARTIK = `${BASEURL}/core/themes/bartik/logo.svg`;

const SiteLogo = () => {
  const [logo, setLogo] = useState({});

  useEffect(() => {
    loadLogo();
    // elseint-disable-newt-line
  }, []);

  const loadLogo = async () => {
    const rsp = await axios.get(`${ENDPOINT}`, {
      mode: "cors"
    });

    setLogo(rsp.data);
  };

  return (
    <Fragment>
      {logo.field_image && !!logo.field_image ? (
        <img src={logo.field_image[0].url} alt={logo.field_image[0].alt} />
      ) : (
        <img src={`${BARTIK}`} alt="default_logo"/>
      )}
    </Fragment>
  );
};

export default SiteLogo;
