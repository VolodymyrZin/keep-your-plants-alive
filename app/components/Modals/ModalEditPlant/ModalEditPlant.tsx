import { IconUpload, IconX } from '@tabler/icons-react';
import css from './ModalEditPlant.module.css';
import Image from 'next/image';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { updatePlantFields, updatePlantPhoto } from '@/lib/api/garden';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import { useModalStore } from '@/store/modalStore';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPlantById } from '@/lib/api/garden';
import Loader from '../../common/Loader/Loader';
import type { EditPlantFormValues } from '@/types/plant';
export interface ModalEditPlantProps {
  id: string;
}
export default function ModalEditPlant({ id }: ModalEditPlantProps) {
  const speciesId = useModalStore(state => state.speciesId);
  const closeModal = useModalStore(state => state.closeModal);
  const queryClient = useQueryClient();
  const { data, isError, isLoading } = useQuery({
    queryKey: ['plant', id],
    queryFn: () => getPlantById(id),
  });

  const EditPlantValidationSchema = Yup.object().shape({});
  const handleSubmit = async (values: EditPlantFormValues) => {
    const { photo, ...plantFields } = values;
    const formData = new FormData();
    if (photo) {
      formData.append('photo', photo);
    }
    try {
      if (photo) {
        await updatePlantPhoto(id, formData);
      }
      await updatePlantFields(id, plantFields);
      await queryClient.invalidateQueries({ queryKey: ['plants'] });
      closeModal();
      toast.success('Changes saved');
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error?.status === 400) {
        toast.error('Validation error');
      } else if (axios.isAxiosError(error) && error?.status === 401) {
        toast.error('Unauthorized');
      } else if (axios.isAxiosError(error) && error?.status === 404) {
        toast.error('Plant not found');
      } else {
        toast.error('Something went wrong.Try again');
      }
    }
  };
  if (isLoading) return <Loader />;

  if (isError) {
    toast.error('Failed to load plant');
    return null;
  }
  if (!data) return null;
  const initialValues = {
    speciesId: data.speciesId._id,
    nickname: data.nickname,
    location: data.location,
    acquiredAt: data.acquiredAt,
    wateringFrequencyDays: data.wateringFrequencyDays,
    photo: null,
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={EditPlantValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={css.modalContent}>
            <header className={css.header}>
              <h1 className={css.title}>Edit plant</h1>
              <IconX stroke={2} color="#424844" />
            </header>
            <div className={css.modalForm}>
              <div className={css.imageBlock}>
                <div className={css.imageWrapper}>
                  <Image
                    src="/images/plant.avif"
                    fill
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
                  <span className={css.validFormatsFile}>
                    .jpg, .png, .webp
                  </span>
                </div>
              </div>
              <ul className={css.inputList}>
                <li className={css.inputItem}>
                  <label htmlFor="name" className={css.inputLabel}>
                    GIVE IT A NAME
                  </label>
                  <Field
                    type="text"
                    id="name"
                    name="nickname"
                    placeholder="e.g. Phyllis"
                    required
                    className={css.input}
                  />
                  <ErrorMessage name="nickname">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                </li>
                <li className={css.inputItem}>
                  <label htmlFor="select" className={css.inputLabel}>
                    SPECIES
                  </label>
                  <Field
                    as="select"
                    id="species"
                    name="speciesId"
                    defaultValue="Select species"
                    className={css.select}
                  >
                    <ErrorMessage name="speciesId">
                      {msg => (
                        <div className={css.errorWrapper}>
                          <span className={css.error}>{msg}</span>
                        </div>
                      )}
                    </ErrorMessage>
                    <option value="Select species" disabled>
                      Select species
                    </option>
                    <option value="pothos">Pothos</option>
                    <option value="snake_plant">Snake Plant</option>
                  </Field>
                </li>
                <li className={css.inputItem}>
                  <label htmlFor="acquisition_date" className={css.inputLabel}>
                    WHEN DID YOU GET IT?
                  </label>
                  <Field
                    type="date"
                    id="acquisition_date"
                    name="acquiredAt"
                    defaultValue=""
                    className={css.input}
                  />
                  <ErrorMessage name="acquiredAt">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                  {/* <IconCalendar
              stroke={2}
              size={22}
              color="#727974"
              aria-hidden="true"
              className={css.calendarIcon}
            /> */}
                </li>
                <li className={css.inputItem}>
                  <label htmlFor="location" className={css.inputLabel}>
                    WHERE DOES IT LIVE?
                  </label>
                  <Field
                    type="text"
                    id="location"
                    name="location"
                    placeholder="e.g. Kitchen window"
                    className={css.input}
                  />
                  <ErrorMessage name="location">
                    {msg => (
                      <div className={css.errorWrapper}>
                        <span className={css.error}>{msg}</span>
                      </div>
                    )}
                  </ErrorMessage>
                  {/* <svg
              width={16}
              height={20}
              aria-hidden="true"
              className={css.locationIcon}
            >
              <use href="/sprite.svg#icon-location" />
            </svg> */}
                </li>
                <li className={css.inputItem}>
                  <div className={css.frequencyWrapper}>
                    <label
                      htmlFor="wateringIntervalDays"
                      className={css.frequencyInputLabel}
                    >
                      WATER EVERY (DAYS)
                    </label>
                    <Field
                      type="number"
                      id="wateringIntervalDays"
                      name="wateringFrequencyDays"
                      placeholder="7"
                      className={css.frequency}
                    />
                    <ErrorMessage name="wateringFrequencyDays">
                      {msg => (
                        <div className={css.errorWrapper}>
                          <span className={css.error}>{msg}</span>
                        </div>
                      )}
                    </ErrorMessage>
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
              <button
                type="button"
                disabled={isSubmitting}
                className={css.saveChangesBtn}
              >
                {isSubmitting ? 'Saving...' : 'Save changes'}
              </button>
            </footer>
          </Form>
        )}
      </Formik>
    </>
  );
}
