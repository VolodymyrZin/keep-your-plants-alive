import {
  IconCircle,
  IconPlaystationCircleFilled,
  IconSearch,
  IconX,
} from '@tabler/icons-react';
import css from './PlantFilters.module.css';
export default function PlantFilters() {
  return (
    <section className={css.plantFiltersSection}>
      <div className="container">
        <form className={css.filtersForm}>
          <ul className={css.filtersList}>
            <li className={css.filtersItem}>
              <label
                htmlFor="search"
                className={`${css.plantFiltersName} ${css.search}`}
              >
                Search
              </label>
              <input
                type="text"
                id="search"
                placeholder="Search by name..."
                name="search"
                className={css.plantFiltersInput}
              />
              <IconSearch
                stroke={2}
                color="#727974"
                aria-hidden="true"
                className={css.iconSearch}
              />
            </li>
            <li className={css.filtersItem}>
              <fieldset className={css.fieldset}>
                <legend className={css.plantFiltersName}>LIGHT </legend>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="any_light"
                    name="light"
                    value=""
                    defaultChecked
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any_light"
                    className={`${css.plantFiltersLabel} ${css.active}`}
                  >
                    Any light
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="full_sun"
                    name="light"
                    value="full_sun"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="full_sun" className={css.plantFiltersLabel}>
                    Full sun
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="bright_indirect"
                    name="light"
                    value="bright_indirect"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="bright_indirect"
                    className={css.plantFiltersLabel}
                  >
                    Bright indirect
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="low_light"
                    name="light"
                    value="low_light"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="low_light" className={css.plantFiltersLabel}>
                    Low light
                  </label>
                </div>
              </fieldset>
            </li>
            <li className={css.filtersItem}>
              <fieldset className={css.fieldset}>
                <legend className={css.plantFiltersName}>WATERING</legend>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="any_frequency"
                    name="wateringFrequency"
                    defaultChecked
                    value=""
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any_frequency"
                    className={`${css.plantFiltersLabel} ${css.active}`}
                  >
                    Any frequency
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="daily"
                    name="wateringFrequency"
                    value="daily"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="daily" className={css.plantFiltersLabel}>
                    Daily
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="weekly"
                    name="wateringFrequency"
                    value="weekly"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="weekly" className={css.plantFiltersLabel}>
                    Weekly
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="bi_weekly"
                    name="wateringFrequency"
                    value="bi_weekly"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="bi_weekly" className={css.plantFiltersLabel}>
                    Bi-weekly
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="monthly"
                    name="wateringFrequency"
                    value="monthly"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="monthly" className={css.plantFiltersLabel}>
                    Monthly
                  </label>
                </div>
              </fieldset>
            </li>
            <li className={css.filtersItem}>
              <fieldset className={css.fieldset}>
                <legend className={css.plantFiltersName}>PET-FRIENDLY</legend>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="any"
                    name="toxicToPets"
                    defaultChecked
                    value=""
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any"
                    className={`${css.plantFiltersLabel} ${css.active}`}
                  >
                    Any
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="safe_for_pets"
                    name="toxicToPets"
                    value="false"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="safe_for_pets"
                    className={css.plantFiltersLabel}
                  >
                    Safe for pets
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="toxic_to_pets"
                    name="toxicToPets"
                    value="true"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="toxic_to_pets"
                    className={css.plantFiltersLabel}
                  >
                    Toxic to pets
                  </label>
                </div>
              </fieldset>
            </li>
            <li className={css.filtersItem}>
              <fieldset className={css.fieldset}>
                <legend className={css.plantFiltersName}>DIFFICULTY</legend>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="any_level"
                    name="difficulty"
                    defaultChecked
                    value=""
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any_level"
                    className={`${css.plantFiltersLabel} ${css.active}`}
                  >
                    Any level
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="easy"
                    name="difficulty"
                    value="easy"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="easy" className={css.plantFiltersLabel}>
                    Easy
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="medium"
                    name="difficulty"
                    value="medium"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="medium" className={css.plantFiltersLabel}>
                    Medium
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="hard"
                    name="difficulty"
                    value="hard"
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label htmlFor="hard" className={css.plantFiltersLabel}>
                    Hard
                  </label>
                </div>
              </fieldset>
            </li>
            <li className={css.filtersItem}>
              <fieldset className={`${css.fieldset} ${css.sortBy}`}>
                <legend className={css.plantFiltersName}>SORT BY</legend>
                <div className={`${css.filterValue} ${css.sortBy}`}>
                  <input
                    type="radio"
                    id="sort_difficulty"
                    name="sortBy"
                    value="difficulty"
                    defaultChecked
                    className={`${css.plantFiltersRadio} ${css.sortBy} visuallyHidden`}
                  />
                  <label
                    htmlFor="sort_difficulty"
                    className={`${css.plantFiltersLabel} ${css.sortBy}`}
                  >
                    <IconPlaystationCircleFilled
                      className={css.filledIcon}
                      color="#163428"
                    />
                    <IconCircle stroke={1} className={css.emptyIcon} />
                    Difficulty
                  </label>
                </div>
                <div className={`${css.filterValue} ${css.sortBy}`}>
                  <input
                    type="radio"
                    id="sort_popularity"
                    name="sortBy"
                    value="popularity"
                    className={`${css.plantFiltersRadio} ${css.sortBy} visuallyHidden`}
                  />
                  <label
                    htmlFor="sort_popularity"
                    className={`${css.plantFiltersLabel} ${css.sortBy}`}
                  >
                    <IconPlaystationCircleFilled
                      className={css.filledIcon}
                      color="#163428"
                    />
                    <IconCircle stroke={1} className={css.emptyIcon} />
                    Popularity
                  </label>
                </div>
              </fieldset>
            </li>
            <li className={css.filtersItem}>
              <button type="button" className={css.clearFiltersBtn}>
                <IconX stroke={2} size={16} color="#964824" />
                <span className={css.clearFiltersText}>Clear filters</span>
              </button>
            </li>
          </ul>
        </form>
      </div>
    </section>
  );
}
