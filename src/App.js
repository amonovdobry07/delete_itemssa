import { use, useState } from "react";
import "./App.css";

function App() {
  const [web, setWeb] = useState("Frontend");
  const [frontend, setFrontend] = useState("Frontend");
  const [bekcend, setBekcend] = useState("Bekcend");
  const [sonfware, setSoftware] = useState("Software");

  const [show, setShown] = useState(false);
  const [backshow, setBackshow] = useState(false);
  const [softshow, setSoftShow] = useState(false);

  const [aboutF, setAboutF] = useState(" ");
  const [babout, setBabout] = useState(" ");
  const [softtext, setSoftText] = useState(" ");

  const [kurslar, setKuraslar] = useState([
    { title: "Frontend", id: 1 },
    { title: "Beckend", id: 2 },
    { title: "Smm", id: 3 },
    { title: "Mobilografia", id: 4 },
    { title: "Phyton", id: 5 },
  ]);

  const ResetKurslar = () => {
    setKuraslar([
      { title: "Frontend", id: 1 },
      { title: "Beckend", id: 2 },
      { title: "Smm", id: 3 },
      { title: "Mobilografia", id: 4 },
      { title: "Phyton", id: 5 },
    ]);
  };

  const DeleteKurs = (id) => {
    const filter = kurslar.filter((singl) => {
      return singl.id !== id;
    });
    setKuraslar(filter);
  };

  return (
    <div className="App">
      <h1 style={{ marginTop: "20px" }}> Salom </h1>
      <h1>Sizning Qiziqishingiz : {web} </h1>
      {web === "Frontend" ? (
        <button
          className="btn"
          onClick={() => {
            setWeb("Bekcend");
          }}
        >
          Change
        </button>
      ) : (
        <button
          className="btn"
          style={{ marginLeft: "10px" }}
          onClick={() => {
            setWeb("Frontend");
          }}
        >
          Back
        </button>
      )}
      <div className="container">
        <div className="cards">
          <h1>{frontend}</h1>
          {!show && (
            <button
              onClick={() => {
                setAboutF(
                  "Frontend — bu veb dasturlashning foydalanuvchi koradigan qismi. Oddiy qilib aytganda, frontend — bu web-sayt yoki web-dasturdagi dizayn, ranglar, tugmalar, animatsiyalar va foydalanuvchi bilan bo‘ladigan barcha interaktivlik."
                );
                setShown(true);
              }}
            >
              About
            </button>
          )}
          <p>{aboutF}</p>
          {show && (
            <button
              btn
              onClick={() => {
                setAboutF(" ");
                setShown(false);
              }}
            >
              clear
            </button>
          )}
        </div>
        <div className="cards">
          <h1>{bekcend}</h1>
          {!backshow && (
            <button
              onClick={() => {
                setBabout(
                  "Backend deganda web yoki  frontend foydalanuvchi kradigan va ishlatadigan qism dizayn, tugmalar, matnlar, backend esa  malumotlar, hisob-kitoblar, xavfsizlik va serverdagi jarayonlarni boshqaradigan qismdir"
                );
                setBackshow(true);
              }}
            >
              About
            </button>
          )}
          <p>{babout}</p>
          {backshow && (
            <button
              onClick={() => {
                setBabout(" ");
                setBackshow(false);
              }}
            >
              clear
            </button>
          )}
        </div>
        <div className="cards">
          <h1>{sonfware}</h1>
          {!softshow && (
            <button
              onClick={() => {
                setSoftText(
                  " (dasturiy ta’minot) degani  va ilovalar majmuasi. Oddiy qilib aytganda, hardware (temir qism – kompyuterning jismoniy qismi) bo‘lsa, software – uni harakatlantiradigan, ishlashini ta’minlaydigan kodlar va dasturlardir."
                );
                setSoftShow(true);
              }}
            >
              About
            </button>
          )}
          <p>{softtext}</p>
          {softshow && (
            <button
              onClick={() => {
                setSoftText(" ");
                setSoftShow(false);
              }}
            >
              clear
            </button>
          )}
        </div>
      </div>

      <div className="containerr">
        <h1>Kurslar</h1>
        {kurslar.length > 0 ? (
          kurslar.map((kurs) => (
            <div className="kurslar" key={kurs.id}>
              {kurs.title}
              <button onClick={() => DeleteKurs(kurs.id)}>Delete</button>
            </div>
          ))
        ) : (
          <button className="bttn" onClick={ResetKurslar}>Up Load</button>
        )}
      </div>
    </div>
  );
}

export default App;
