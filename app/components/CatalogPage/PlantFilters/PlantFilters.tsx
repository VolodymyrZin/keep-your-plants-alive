'use client';
import {
  IconCircle,
  IconPlaystationCircleFilled,
  IconSearch,
  IconX,
} from '@tabler/icons-react';
import css from './PlantFilters.module.css';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
export type FilterParam =
  | 'light'
  | 'wateringFrequency'
  | 'toxicToPets'
  | 'difficulty'
  | 'sortBy';

export default function PlantFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const search = searchParams.get('search');
  const light = searchParams.get('light');
  const wateringFrequency = searchParams.get('wateringFrequency');
  const toxicToPets = searchParams.get('toxicToPets');
  const difficulty = searchParams.get('difficulty');
  const sortBy = searchParams.get('sortBy');

  const [searchValue, setSearchValue] = useState(search ?? '');

  const handleFilterChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    typeFilter: FilterParam
  ) => {
    const params = new URLSearchParams(searchParams.toString());
    const value = event.target.value;
    if (value) {
      params.set('page', '1');
      params.set(typeFilter, value);
    } else {
      params.set('page', '1');
      params.delete(typeFilter);
    }
    const query = params.toString();
    if (query) {
      router.replace(`${pathname}?${query}`);
    } else {
      router.replace(`${pathname}`);
    }
  };
  useEffect(() => {
    if (searchValue === (searchParams.get('search') ?? '')) {
      return;
    }
    const copySearchParams = new URLSearchParams(searchParams.toString());
    const id = setTimeout(() => {
      if (searchValue) {
        copySearchParams.set('page', '1');
        copySearchParams.set('search', searchValue);
      } else {
        copySearchParams.set('page', '1');
        copySearchParams.delete('search');
      }
      const query = copySearchParams.toString();
      if (query) {
        router.replace(`${pathname}?${query}`);
      } else {
        router.replace(`${pathname}`);
      }
    }, 500);
    return () => clearTimeout(id);
  }, [searchValue, searchParams, pathname, router]);
  const handleClearFilters = () => {
    setSearchValue('');
    router.replace(`${pathname}`);
  };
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
                value={searchValue}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchValue(event.target.value)
                }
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
                    onChange={event => handleFilterChange(event, 'light')}
                    checked={light === '' || light === null}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any_light"
                    className={`${css.plantFiltersLabel} ${
                      light === '' || light === null ? css.active : ''
                    }`}
                  >
                    Any light
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="full_sun"
                    name="light"
                    checked={light === 'full_sun'}
                    value="full_sun"
                    onChange={event => handleFilterChange(event, 'light')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="full_sun"
                    className={`${css.plantFiltersLabel} ${light === 'full_sun' ? css.active : ''}`}
                  >
                    Full sun
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="bright_indirect"
                    name="light"
                    checked={light === 'bright_indirect'}
                    value="bright_indirect"
                    onChange={event => handleFilterChange(event, 'light')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="bright_indirect"
                    className={`${css.plantFiltersLabel} ${light === 'bright_indirect' ? css.active : ''}`}
                  >
                    Bright indirect
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="low_light"
                    name="light"
                    checked={light === 'low_light'}
                    value="low_light"
                    onChange={event => handleFilterChange(event, 'light')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="low_light"
                    className={`${css.plantFiltersLabel} ${light === 'low_light' ? css.active : ''}`}
                  >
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
                    checked={
                      wateringFrequency === '' || wateringFrequency === null
                    }
                    value=""
                    onChange={event =>
                      handleFilterChange(event, 'wateringFrequency')
                    }
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any_frequency"
                    className={`${css.plantFiltersLabel} ${wateringFrequency === '' || wateringFrequency === null ? css.active : ''}`}
                  >
                    Any frequency
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="daily"
                    name="wateringFrequency"
                    checked={wateringFrequency === 'daily'}
                    value="daily"
                    onChange={event =>
                      handleFilterChange(event, 'wateringFrequency')
                    }
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="daily"
                    className={`${css.plantFiltersLabel} ${wateringFrequency === 'daily' ? css.active : ''}`}
                  >
                    Daily
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="weekly"
                    name="wateringFrequency"
                    checked={wateringFrequency === 'weekly'}
                    value="weekly"
                    onChange={event =>
                      handleFilterChange(event, 'wateringFrequency')
                    }
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="weekly"
                    className={`${css.plantFiltersLabel} ${wateringFrequency === 'weekly' ? css.active : ''}`}
                  >
                    Weekly
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="bi_weekly"
                    name="wateringFrequency"
                    checked={wateringFrequency === 'bi_weekly'}
                    value="bi_weekly"
                    onChange={event =>
                      handleFilterChange(event, 'wateringFrequency')
                    }
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="bi_weekly"
                    className={`${css.plantFiltersLabel} ${wateringFrequency === 'bi_weekly' ? css.active : ''}`}
                  >
                    Bi-weekly
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="monthly"
                    name="wateringFrequency"
                    checked={wateringFrequency === 'monthly'}
                    value="monthly"
                    onChange={event =>
                      handleFilterChange(event, 'wateringFrequency')
                    }
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="monthly"
                    className={`${css.plantFiltersLabel} ${wateringFrequency === 'monthly' ? css.active : ''}`}
                  >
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
                    checked={toxicToPets === '' || toxicToPets === null}
                    value=""
                    onChange={event => handleFilterChange(event, 'toxicToPets')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any"
                    className={`${css.plantFiltersLabel} ${toxicToPets === '' || toxicToPets === null ? css.active : ''}`}
                  >
                    Any
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="safe_for_pets"
                    name="toxicToPets"
                    checked={toxicToPets === 'false'}
                    value="false"
                    onChange={event => handleFilterChange(event, 'toxicToPets')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="safe_for_pets"
                    className={`${css.plantFiltersLabel} ${toxicToPets === 'false' ? css.active : ''}`}
                  >
                    Safe for pets
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="toxic_to_pets"
                    name="toxicToPets"
                    checked={toxicToPets === 'true'}
                    value="true"
                    onChange={event => handleFilterChange(event, 'toxicToPets')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="toxic_to_pets"
                    className={`${css.plantFiltersLabel} ${toxicToPets === 'true' ? css.active : ''}`}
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
                    checked={difficulty === '' || difficulty === null}
                    value=""
                    onChange={event => handleFilterChange(event, 'difficulty')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="any_level"
                    className={`${css.plantFiltersLabel} ${difficulty === '' || difficulty === null ? css.active : ''}`}
                  >
                    Any level
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="easy"
                    name="difficulty"
                    checked={difficulty === 'easy'}
                    value="easy"
                    onChange={value => handleFilterChange(value, 'difficulty')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="easy"
                    className={`${css.plantFiltersLabel} ${difficulty === 'easy' ? css.active : ''}`}
                  >
                    Easy
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="medium"
                    name="difficulty"
                    checked={difficulty === 'medium'}
                    value="medium"
                    onChange={value => handleFilterChange(value, 'difficulty')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="medium"
                    className={`${css.plantFiltersLabel} ${difficulty === 'medium' ? css.active : ''}`}
                  >
                    Medium
                  </label>
                </div>
                <div className={css.filterValue}>
                  <input
                    type="radio"
                    id="hard"
                    name="difficulty"
                    checked={difficulty === 'hard'}
                    value="hard"
                    onChange={value => handleFilterChange(value, 'difficulty')}
                    className={`${css.plantFiltersRadio} visuallyHidden`}
                  />
                  <label
                    htmlFor="hard"
                    className={`${css.plantFiltersLabel} ${difficulty === 'hard' ? css.active : ''}`}
                  >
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
                    checked={sortBy === 'difficulty' || sortBy === null}
                    value=""
                    onChange={event => handleFilterChange(event, 'sortBy')}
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
                    checked={sortBy === 'popularity'}
                    onChange={event => handleFilterChange(event, 'sortBy')}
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
              <button
                type="button"
                onClick={handleClearFilters}
                className={css.clearFiltersBtn}
              >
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
