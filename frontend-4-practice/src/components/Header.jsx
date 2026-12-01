export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a className="brand" href="#" aria-label="СВОЙ — главная">
          <span className="brand-name">СВОЙ</span>
          <span className="brand-caption">БАРБЕРШОП</span>
        </a>
        <p className="header-description">Мужские стрижки и уход</p>
        <button className="home-button" type="button">На главную</button>
      </div>
    </header>
  );
}
