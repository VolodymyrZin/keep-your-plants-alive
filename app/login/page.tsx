import LoginForm from '../components/LoginPage/LoginForm/LoginForm';
import CrossLink from '../components/LoginPage/CrossLink/CrossLink';

import Title from '../components/LoginPage/Title/Title';
import css from './page.module.css';
import PlantBlock from '../components/LoginPage/PlantBlock/PlantBlock';
export default function Page() {
  return (
    <main className={css.main} data-layout="login">
      <PlantBlock />
      <div className={css.content}>
        <Title />
        <LoginForm />
        <CrossLink />
      </div>
    </main>
  );
}
