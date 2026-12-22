import { Oval } from 'react-loader-spinner';
import css from './Loader.module.css';
export default function Loader() {
  return (
    <div className={css.loaderWrapper}>
      <Oval
        visible={true}
        height="30"
        width="30"
        color="#4fa94d"
        ariaLabel="oval-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
}
