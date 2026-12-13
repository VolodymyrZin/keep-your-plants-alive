import { IconHeartFilled } from '@tabler/icons-react';
import css from './AddToGardenBtn.module.css';
export default function AddToGardenBtn() {
  return (
    <section className={css.AddToGardenBtnSection}>
      <div className="container">
        <button type="button" className={css.addMyGardenBtn}>
          <IconHeartFilled />
          Add to my garden
        </button>
      </div>
    </section>
  );
}
