import style from './Header.module.css'

function Header() {
  return (
    <div className={style.container}>
      <div className={style.kotak}>
        <div className={style.text}>
          <h1>HOME</h1>
          <h1>PROFILE</h1>
          <h1>MENU</h1>
          <h1>LOCAL</h1>
        </div>
      </div>
    </div>
  );
}

export default Header;