import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { scrollToTop, storeFront } from "../helpers/functions.jsx";
import { weAreBlockQuery, weAreBlockNumbersQuery } from "../helpers/queries.jsx";

import Button from "../components/Button.jsx";
import ChooseClub from "../components/ChooseClub.jsx";
import FairplaySwiper from "../components/FairplaySwiper.jsx";
import footballGoal from "../img/football-goal.svg";
import painting from "../img/painting.svg";
import flower from "../img/flower.svg";
import arrowRight from "../img/small-arrow-right.svg";
import Reviews from "../components/Reviews.jsx";

export default function StartPage({ products, teams, setTeams, team, setTeam, isPickTeam, setIsPickTeam, setFilter, setIsEditorOpen }) {
  const [buttons, setButtons] = useState({ firstButton: null, firstButtonUrl: null, secondButton: null, secondButtonUrl: null, thirdButton: null, thirdButtonUrl: null });
  const [coverImage, setCoverImage] = useState(null);
  const [description, setDescription] = useState(null);
  const [heading, setHeading] = useState(null);
  const [startBlock, setStartBlock] = useState(null);
  const [weAreBlock, setWeAreBlock] = useState(null);
  const [weAreBlockNumbers, setWeAreBlockNumbers] = useState(null);

  const startBlockQuery = `{
    metaobjects(type: "startsida_block", first: 1) {
      edges {
        node {
          fields {
            reference {
              ... on MediaImage {
                image {
                  url
                }
              }
            }
            key
            value
          }
        }
      }
    }
  }`;

  const getWeAreBlock = async () => {
    const data = await storeFront(weAreBlockQuery);
    if (!data) return;
    setWeAreBlock(data.data.metaobjects.edges[0].node.fields);
  };

  const getWeAreNumbersBlock = async () => {
    const data = await storeFront(weAreBlockNumbersQuery);
    if (!data) return;
    createWeAreBlockNumbers(data.data.metaobjects.edges);
  };

  const createWeAreBlockNumbers = (data) => {
    const tempArray = [];
    for (let i = 0; i < data.length; i++) {
      const dataItemArray = data[i].node.fields;
      const title = dataItemArray.filter((arr) => arr.key === "number")[0].value;
      const info = dataItemArray.filter((arr) => arr.key === "description")[0].value;
      tempArray.push({ title: title, info: info });
    }
    setWeAreBlockNumbers(tempArray);
  };

  useEffect(() => {
    const getStartPageBlock = async () => {
      const data = await storeFront(startBlockQuery);
      if (!data) return;
      setStartBlock(data.data.metaobjects.edges[0]);
    };
    getStartPageBlock();
    getWeAreBlock();
    getWeAreNumbersBlock();
    scrollToTop();
  }, [startBlockQuery]);

  useEffect(() => {
    if (!startBlock) return;
    const tempHeading = startBlock.node.fields.filter((curr) => curr.key === "heading");
    setHeading(tempHeading[0].value);
    const tempDesc = startBlock.node.fields.filter((curr) => curr.key === "small");
    setDescription(tempDesc[0].value);
    const tempImage = startBlock.node.fields.filter((curr) => curr.key === "omslagsbild");
    setCoverImage(tempImage[0].reference.image.url);
    const tempFirstBtn = startBlock.node.fields.filter((curr) => curr.key === "knapp_1_titel")[0].value;
    const tempSecondBtn = startBlock.node.fields.filter((curr) => curr.key === "knapp_2_titel")[0].value;
    const tempThirdBtn = startBlock.node.fields.filter((curr) => curr.key === "knapp_3_titel")[0].value;
    const tempFirstBtnUrl = startBlock.node.fields.filter((curr) => curr.key === "knapp_1_lank")[0].value;
    const tempSecondBtnUrl = startBlock.node.fields.filter((curr) => curr.key === "knapp_2_lank")[0].value;
    const tempThirdBtnUrl = startBlock.node.fields.filter((curr) => curr.key === "knapp_3_lank")[0].value;
    setButtons({ firstButton: tempFirstBtn, firstButtonUrl: tempFirstBtnUrl, secondButton: tempSecondBtn, secondButtonUrl: tempSecondBtnUrl, thirdButton: tempThirdBtn, thirdButtonUrl: tempThirdBtnUrl });
  }, [startBlock]);

  return (
    <div className="startpage">
      <div className="chooser-component-wrapper">
        <ChooseClub teams={teams} setTeams={setTeams} team={team} setTeam={setTeam} isPickTeam={isPickTeam} setIsPickTeam={setIsPickTeam} setFilter={setFilter} />
      </div>
      <div className="max-width-block">
        <div className="hero-block-wrapper">
          <div className="hero-block" style={{ backgroundImage: `url(${coverImage})` }}>
            <h1 className="clash-font">{heading}</h1>
            <p className="clash-font">{description}</p>
            <div className="buttons-wrapper">
              <Button name={buttons.firstButton} hasBorder={true} bgColor={"white"} hoverColor={"rgba(255,255,255, .9)"} color={"#274F3E"} link={buttons.firstButtonUrl} classList={"big-buttons"} />
              <Button name={buttons.secondButton} hasBorder={true} classList={"haj-ml-9 big-buttons"} link={buttons.secondButtonUrl} hoverColor={"rgba(255,255,255, 0.3)"} />
            </div>
            <Button name={buttons.thirdButton} hasBorder={true} classList={"big-buttons"} link={buttons.thirdButtonUrl} hoverColor={"rgba(255,255,255, 0.3)"} />
            <div className="overlay" />
          </div>
        </div>
      </div>
      <div className="max-width-block">
        <div className="card-block-wrapper">
          <div className="card">
            <img src={footballGoal} alt="Football goal" />
            <h3 className="clash-font">Tjäna pengar till föreningen, laget eller klassen</h3>
            <p>Inget krav på försäljning för att komma igång!</p>
            <Button name={"REGISTRERA ER GRATIS"} bgColor={"#00B266"} link={"start-selling"} hoverColor={"#11CB7C"} />
          </div>
          <div className="card">
            <img src={painting} alt="Painting" />
            <h3 className="clash-font">Handla och stötta barn & ungas föreningsliv</h3>
            <p>Generös förtjänst på alla våra produkter!</p>
            <Button name={"HANDLA NU"} bgColor={"#00B266"} link={"/products/kategorier/skapa-sjalv-alla"} hoverColor={"#11CB7C"} />
          </div>
        </div>
      </div>
      <div className="swiper-block-wrapper">
        <div className="info-block">
          <img src={flower} alt="Flower" />
          <h3 className="clash-font">Print trycks on demand i Sverige!</h3>
          <Link to="sustainability">
            <p>LÄS MER OM HÅLLBARHET</p>
            <img className="haj-ml-9" src={arrowRight} alt="Arrow right" />
          </Link>
          <h2 className="clash-font">Utvalda produkter</h2>
        </div>
        <FairplaySwiper products={products} setIsEditorOpen={setIsEditorOpen} />
      </div>
      <div className="products-button">
        <Button name={"FLER PRODUKTER"} link={"/products/kategorier/skapa-sjalv-alla"} hasBorder={true} borderColor={"#274F3E"} hoverColor={"rgba(39, 79, 62, .1)"} color={"#274F3E"} />
      </div>
      <div className="max-width-block has-background">
        <div className="reviews-component-wrapper">
          <div className="reviews-quote">
            <h1 className="clash-font">Omdömen</h1>
            <p>Så här säger våra kunder!</p>
          </div>
          <Reviews />
        </div>
      </div>
    </div>
  );
}
