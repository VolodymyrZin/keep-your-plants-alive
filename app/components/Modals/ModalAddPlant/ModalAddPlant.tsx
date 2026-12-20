import { IconCalendar, IconUpload, IconX } from '@tabler/icons-react';
import css from './ModalAddPlant.module.css';
import Image from 'next/image';

export default function ModalAddPlant() {
  return (
    <div className={css.modalContent}>
      <header className={css.header}>
        <h1 className={css.title}>Add a new plant</h1>
        <IconX stroke={2} color="#424844" />
      </header>
      <div className={css.modalForm}>
        <div className={css.imageBlock}>
          <div className={css.imageWrapper}>
            <Image
              src="/images/plant.avif"
              fill
              sizes="133px"
              alt="Plant photo"
              className={css.image}
            />
          </div>
          <div className={css.chooseFileWrapper}>
            <label htmlFor="file" className={css.inputFileLabel}>
              <IconUpload stroke={2} size={20} color="#1a1c1a" />
              Choose file
            </label>
            <input type="file" id="file" className={css.chooseFileBtn} />
            <span className={css.validFormatsFile}>.jpg, .png, .webp</span>
          </div>
        </div>
        <ul className={css.inputList}>
          <li className={css.inputItem}>
            <label htmlFor="name" className={css.inputLabel}>
              GIVE IT A NAME
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Phyllis"
              required
              className={css.input}
            />
          </li>
          <li className={css.inputItem}>
            <label htmlFor="select" className={css.inputLabel}>
              SPECIES
            </label>
            <select
              id="species"
              name="species"
              defaultValue="Select species"
              className={css.select}
            >
              <option value="Select species" disabled>
                Select species
              </option>
              <option value="pothos">Pothos</option>
              <option value="snake_plant">Snake Plant</option>
            </select>
          </li>
          <li className={css.inputItem}>
            <label htmlFor="acquisition_date" className={css.inputLabel}>
              WHEN DID YOU GET IT?
            </label>
            <input
              type="date"
              id="acquisition_date"
              name="acquisition_date"
              defaultValue=""
              className={css.input}
            />
            <IconCalendar
              stroke={2}
              size={22}
              color="#727974"
              aria-hidden="true"
              className={css.calendarIcon}
            />
          </li>
          <li className={css.inputItem}>
            <label htmlFor="location" className={css.inputLabel}>
              WHERE DOES IT LIVE?
            </label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="e.g. Kitchen window"
              className={css.input}
            />
            <svg
              width={16}
              height={20}
              aria-hidden="true"
              className={css.locationIcon}
            >
              <use href="/sprite.svg#icon-location" />
            </svg>
          </li>
          <li className={css.inputItem}>
            <div className={css.frequencyWrapper}>
              <label
                htmlFor="wateringIntervalDays"
                className={css.frequencyInputLabel}
              >
                WATER EVERY (DAYS)
              </label>
              <input
                type="number"
                id="wateringIntervalDays"
                name="wateringIntervalDays"
                placeholder="7"
                className={css.frequency}
              />
            </div>
            <div className={css.frequencyScale}>
              <div className={css.frequencyProgress}></div>
              <div className={css.frequencyPoint}></div>
            </div>
            <div className={css.permissibleValues}>
              <div className={css.hint}>Frequent (1)</div>
              <div className={css.hint}>Monthly (30)</div>
            </div>
          </li>
        </ul>
      </div>
      <footer className={css.footer}>
        <button type="button" className={css.cancelBtn}>
          Cancel
        </button>
        <button type="button" className={css.addToGardenBtn}>
          Add to garden
        </button>
      </footer>
    </div>
  );
}
