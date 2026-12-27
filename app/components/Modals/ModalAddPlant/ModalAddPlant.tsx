import { IconCalendar, IconUpload, IconX } from '@tabler/icons-react';
import css from './ModalAddPlant.module.css';
import Image from 'next/image';
import { useModalStore } from '@/store/modalStore';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPlantSpecies } from '@/lib/api/catalog';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import type { AddPlantFormValues } from '@/types/plant';
import axios from 'axios';
import toast from 'react-hot-toast';
import { addPlant } from '@/lib/api/garden';
import { useEffect, useState } from 'react';

export default function ModalAddPlant() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const closeModal = useModalStore(state => state.closeModal);
  const speciesId = useModalStore(state => state.speciesId);

  const queryClient = useQueryClient();
  const max_photo_size = 5 * 1024 * 1024;
  const allowed_photo_types = ['image/jpeg', 'image/png', 'image/webp'];
  const initialValues = {
    speciesId: speciesId ?? '',
    nickname: '',
    location: '',
    acquiredAt: '',
    wateringFrequencyDays: '',
    photo: null,
  };
  const addPlantValidationSchema = Yup.object().shape({
    photo: Yup.mixed()
      .nullable()
      .test('fileType', 'Only JPEG, PNG, or WebP images are allowed', value => {
        if (!value) return true;
        return (
          value instanceof File && allowed_photo_types.includes(value.type)
        );
      })
      .test('fileSize', 'File size must be 5 MB or less', value => {
        if (!value) return true;
        return value instanceof File && value.size <= max_photo_size;
      })
      .required('Photo is required'),
    nickname: Yup.string()
      .min(1, 'Custom name should be at least 1 characters')
      .max(40, 'Custom name should be maximum 40 characters')
      .trim()
      .required('Custom name is required'),
    speciesId: Yup.string().required('Species are required'),
    location: Yup.string()
      .min(1, 'Location should be at least 1 characters')
      .max(40, 'Location should be maximum 40 characters')
      .trim()
      .required('Location is required'),
    acquiredAt: Yup.date()
      .nullable()
      .max(new Date(), 'Acquisition date cannot be in the future')
      .required('Acquisition date is required'),
    wateringFrequencyDays: Yup.number()
      .integer()
      .min(1, 'Enter a number between 1 and 60')
      .max(60, 'Enter a number between 1 and 60')
      .required('Watering frequency is required'),
  });
  const handleSubmit = async (values: AddPlantFormValues) => {
    const formData = new FormData();
    formData.append('speciesId', values.speciesId);
    formData.append('nickname', values.nickname);
    formData.append('location', values.location);
    formData.append('acquiredAt', values.acquiredAt);
    // formData.append('acquiredAt', new Date(values.acquiredAt).toISOString());
    formData.append(
      'wateringFrequencyDays',
      String(values.wateringFrequencyDays)
    );
    if (values.photo) {
      formData.append('photo', values.photo);
    }

    try {
      await addPlant(formData);
      await queryClient.invalidateQueries({ queryKey: ['plants'] });
      await queryClient.invalidateQueries({ queryKey: ['userStats'] });
      closeModal();
      toast.success('Plant added to your garden');
    } catch (error) {
      console.log(axios.isAxiosError(error) && error.response?.data);
      if (axios.isAxiosError(error) && error.response?.data.message) {
        toast.error(error.response.data.message);
      } else if (axios.isAxiosError(error) && !error.response) {
        toast.error('Unable to connect to the server');
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        toast.error('Validation error or missing photo file');
      } else if (axios.isAxiosError(error) && error.response?.status === 401) {
        toast.error('Unauthorized');
      } else if (axios.isAxiosError(error) && error.response?.status === 500) {
        toast.error('500 Error: Internal Server Error');
      } else {
        toast.error('Something went wrong, try again!');
      }
    }
  };
  const {
    data: species = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['species'],
    queryFn: getPlantSpecies,
  });
  useEffect(() => {
    if (isError) {
      toast.error('Failed to load species');
    }
  }, [isError]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={addPlantValidationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, setFieldValue }) => (
        <Form className={css.modalContent}>
          <div className={css.header}>
            <h1 className={css.title}>Add a new plant</h1>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className={css.closeBtn}
            >
              <IconX stroke={2} color="#424844" />
            </button>
          </div>
          <div className={css.modalForm}>
            <div className={css.imageBlock}>
              <div className={css.imageWrapper}>
                <Image
                  src={previewUrl ? previewUrl : '/images/plant.avif'}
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
                <input
                  type="file"
                  id="file"
                  name="photo"
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    const file = event.currentTarget.files?.[0] ?? null;
                    if (file) {
                      const url = URL.createObjectURL(file);
                      setFieldValue('photo', file);
                      setPreviewUrl(url);
                    } else {
                      setFieldValue('photo', null);
                      setPreviewUrl(null);
                    }
                    event.currentTarget.value = '';
                  }}
                  className={css.chooseFileBtn}
                />
                <ErrorMessage name="photo">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
                <span className={css.validFormatsFile}>.jpg, .png, .webp</span>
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
                <label htmlFor="species" className={css.inputLabel}>
                  SPECIES
                </label>
                <Field
                  as="select"
                  id="species"
                  name="speciesId"
                  className={css.select}
                >
                  <option value="" disabled={isLoading}>
                    {isLoading ? 'Loading species...' : 'Select species'}
                  </option>
                  {species.map(type => (
                    <option value={type._id} key={type._id}>
                      {type.commonName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="speciesId">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
              </li>
              <li className={css.inputItem}>
                <label htmlFor="acquisition_date" className={css.inputLabel}>
                  WHEN DID YOU GET IT?
                </label>
                <Field
                  type="date"
                  id="acquisition_date"
                  name="acquiredAt"
                  className={css.input}
                />
                <IconCalendar
                  stroke={2}
                  size={22}
                  color="#727974"
                  aria-hidden="true"
                  className={css.calendarIcon}
                />
                <ErrorMessage name="acquiredAt">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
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
                <svg
                  width={16}
                  height={20}
                  aria-hidden="true"
                  className={css.locationIcon}
                >
                  <use href="/sprite.svg#icon-location" />
                </svg>
                <ErrorMessage name="location">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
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
                </div>
                <ErrorMessage name="wateringFrequencyDays">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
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
          <div className={css.footer}>
            <button
              type="button"
              onClick={closeModal}
              className={css.cancelBtn}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={css.addToGardenBtn}
            >
              {isSubmitting ? 'Adding...' : 'Add to garden'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
