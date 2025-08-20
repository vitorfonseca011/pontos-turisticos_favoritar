import "./card.css";
import Like from "../Likes/Likes"
import cristo from '../../assets/cristo.webp';
import pelourinho from '../../assets/pelourinho.jpg';
import lencois from '../../assets/lencois.jpeg';
import cataratas from '../../assets/cataratas.jpg'


export default function Card() {
  // Array de pontos turísticos definido aqui dentro
  const pontos = [
    {
      id: 1,
      name: "Cristo Redentor",
      location: "Rio de Janeiro - RJ",
      image: cristo,
      curiosities: [
        "Uma das 7 maravilhas do mundo moderno",
        "Altura de 38 metros",
        "Inaugurado em 1931"
      ]
    },

    {
      id: 2,
      name: "Pelourinho",
      location: "Salvador - BA",
      image: pelourinho,
      curiosities: [
        "O Pelourinho é Patrimônio Mundial da UNESCO.",
        "É um centro cultural vibrante, onde você pode assistir a apresentações de capoeira, ouvir música afro-brasileira e participar de festas populares como o Carnaval de Salvador."
      ]
    },
    {
      id: 3,
      name: "Lençóis Maranhenses",
      location: "Maranhão - MA",
      image: lencois,
      curiosities: [
        "Apesar de parecer um deserto, o parque é famoso por suas lagoas cristalinas que se formam entre as dunas durante a estação chuvosa.",
        "Algumas lagoas abrigam peixes como o trairão, que sobrevivem enterrados na areia durante a seca e ressurgem quando a água retorna."
      ]
    },
    {
      id: 4,
      name: "Cataratas do Iguaçu",
      location: "Misiones Province - Argentina",
      image: cataratas,
      curiosities: [
        "As cataratas são compostas por cerca de 275 quedas d’água e podem atingir até 80 metros de altura, formando um espetáculo natural impressionante.",
        "A região abriga uma das maiores concentrações de borboletas do mundo, com centenas de espécies coloridas que encantam os visitantes."
      ]
    }
  ];

  return (
    <section className="cards-grid">
      {pontos.map((ponto, index) => (
        <article className="card">
          <div className="card__imageWrap" key={index}>
            <img className="card__image" src={ponto.image} alt="Cristo Redentor"/>
          </div>

          

          <div className="card__content">
            <h3 className="card__title">{ponto.name}</h3>
            <p className="card__subtitle">{ponto.location}</p>

            <ul className="card__facts">
              {ponto.curiosities.map((ponto, index) => (
                <li className="card__fact" key={index}>{ponto}</li>
                ))}
            </ul>
            <>
            <Like/>
            </>
          </div>
        </article>
      ))};

    </section>
  );
}
