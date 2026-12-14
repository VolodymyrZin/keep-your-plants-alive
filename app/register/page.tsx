import CrossLink from '../components/RegisterPage/CrossLink/CrossLink';
import PlantBlock from '../components/RegisterPage/PlantBlock/PlantBlock';
import RegisterForm from '../components/RegisterPage/RegisterForm/RegisterForm';
import Title from '../components/RegisterPage/Title/Title';
import css from './page.module.css';
export default function Page() {
  return (
    <main className={css.main}>
      <PlantBlock />
      <div className={css.content}>
        <Title />
        <RegisterForm />
        <CrossLink />
      </div>
    </main>
  );
}
