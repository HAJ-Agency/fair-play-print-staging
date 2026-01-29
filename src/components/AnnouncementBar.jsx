import { useEffect, useState } from "react";
import { storeFront } from "../helpers/functions";
import { Link } from "react-router-dom";

import smallArrow from "../img/small-arrow-white.png";

export default function AnnouncementBar({ setHasAnnouncement }) {
  const [announcement, setAnnouncement] = useState(null);

  const announcementQuery = `{
    metaobjects(type: "annons", first: 1) {
      edges {
        node {
          fields {
            key
            value
          }
        }
      }
    }
  }`;

  useEffect(() => {
    const getAnnouncement = async () => {
      const data = await storeFront(announcementQuery);
      if (!data) return;
      setAnnouncement(data.data.metaobjects.edges[0]);
    };
    getAnnouncement();
  }, [announcementQuery]);

  useEffect(() => {
    if (!announcement) return;

    const tempBool = announcement?.node.fields.filter((field) => field.key === "visa_annons")[0].value;

    if (tempBool === "true") {
      setHasAnnouncement(true);
    } else {
      setHasAnnouncement(false);
    }    
  }, [announcement, setHasAnnouncement]);

  return (
    <>    
      {announcement?.node.fields.filter((field) => field.key === "visa_annons")[0].value === "true" && (
        <div className="announcement-bar">
          <div className="announce-wrapper">
            <p>{announcement?.node.fields.filter((field) => field.key === "annonsering")[0].value}</p>

            <Link to={announcement?.node.fields.filter((field) => field.key === "link")[0].value}>
              {announcement?.node.fields.filter((field) => field.key === "link_text")[0].value}
              <img src={smallArrow} alt="Small arrow" />
            </Link>
          </div>
          <div className="announce-wrapper">
            <p>{announcement?.node.fields.filter((field) => field.key === "annonsering_2")[0].value}</p>
          </div>
        </div>
      )}
    </>
  );
}
