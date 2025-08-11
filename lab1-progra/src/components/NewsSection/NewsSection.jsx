import { newsData } from '../../data/newdata.js';
import NewsCard from '../NewsCard/NewsCard.jsx';
import ButtonNews from '../ButtonNews/ButtonNews.jsx';
import './NewsSection.css';

const NewsSection = () => {
  const headerData = {
    title: "Últimas noticias",
    buttonText2: "Ver todos los artículos de noticias",
    iconobtt: 'https://pbs.twimg.com/media/GyBKVX9W4AAYpt7?format=png&name=small',
  };

  return (
    <section className="news-section">

      <div className="news-section-header">
         <h2 className="new-title">Ultimas noticias</h2>
      </div>


      <div className="news-large-grid">
        <NewsCard {...newsData[0]} size="large" />
        <NewsCard {...newsData[1]} size="large" />
      </div>

      <div className="news-grid">
        {newsData.slice(2).map(item => (
          <NewsCard key={item.id} {...item} size="small" />
        ))}
      </div>


      <div className="news-button-container">
        <ButtonNews text={headerData.buttonText2} icon={headerData.iconobtt} />
      </div>
    </section>
  );
};

export default NewsSection;
