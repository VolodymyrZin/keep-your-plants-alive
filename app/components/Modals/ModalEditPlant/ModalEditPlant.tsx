import { IconUpload, IconX } from '@tabler/icons-react';
import css from './ModalEditPlant.module.css';
import Image from 'next/image';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { updatePlantFields, updatePlantPhoto } from '@/lib/api/garden';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useModalStore } from '@/store/modalStore';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPlantById } from '@/lib/api/garden';
import Loader from '../../common/Loader/Loader';
import type { EditPlantFormValues } from '@/types/plant';
import { useEffect, useState } from 'react';
import { getPlantSpecies } from '@/lib/api/catalog';
export interface ModalEditPlantProps {
  id: string;
}
export default function ModalEditPlant({ id }: ModalEditPlantProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const closeModal = useModalStore(state => state.closeModal);
  const queryClient = useQueryClient();

  const { data, isError, isLoading } = useQuery({
    queryKey: ['plant', id],
    queryFn: () => getPlantById(id),
  });
  const {
    data: species,
    isError: isSpeciesError,
    isLoading: isSpeciesLoading,
  } = useQuery({
    queryKey: ['plantSpecies'],
    queryFn: getPlantSpecies,
  });

  useEffect(() => {
    if (isError) {
      toast.error('Failed to load plant');
    }
  }, [isError]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    if (isSpeciesError) {
      toast.error('Error happened during loading species. Try again');
    }
  }, [isSpeciesError]);

  const EditPlantValidationSchema = Yup.object().shape({
    nickname: Yup.string()
      .min(1, 'Custom name should be at least 1 characters')
      .max(40, 'Custom name should be maximum 40 characters')
      .trim(),
    speciesId: Yup.string(),
    location: Yup.string()
      .min(1, 'Location should be at least 1 characters')
      .max(40, 'Location should be maximum 40 characters')
      .trim(),
    wateringFrequencyDays: Yup.number()
      .integer()
      .min(1, 'Enter a number between 1 and 60')
      .max(60, 'Enter a number between 1 and 60'),
  });

  const handleSubmit = async (values: EditPlantFormValues) => {
    const formData = new FormData();
    let isUpdated = false;
    try {
      if (selectedFile) {
        formData.append('photo', selectedFile);
        await updatePlantPhoto(id, formData);
        isUpdated = true;
      }
      const updatedFields = {
        ...(!values.nickname ? {} : { nickname: values.nickname }),
        ...(!values.location ? {} : { location: values.location }),
        speciesId: values.speciesId,
        wateringFrequencyDays: values.wateringFrequencyDays,
      };
      console.log(initialValues, values);
      if (
        initialValues.speciesId !== values.speciesId ||
        initialValues.wateringFrequencyDays !== values.wateringFrequencyDays ||
        initialValues.nickname !== values.nickname ||
        initialValues.location !== values.location
      ) {
        await updatePlantFields(id, updatedFields);
      }

      isUpdated = true;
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
    } finally {
      if (isUpdated) {
        await queryClient.invalidateQueries({ queryKey: ['plants'] });
        await queryClient.invalidateQueries({ queryKey: ['plant', id] });
      }
    }
  };

  if (isLoading) return <Loader />;
  if (isError) return <p>Failed to load plant. Try again.</p>;
  if (!data) return null;
  const initialValues = {
    speciesId: data.speciesId._id,
    nickname: data.nickname,
    location: data.location,
    wateringFrequencyDays: data.wateringFrequencyDays,
  };
  const handleChangeFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] ?? null;
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setSelectedFile(file);
    } else {
      setPreviewUrl(null);
      setSelectedFile(null);
    }
    event.currentTarget.value = '';
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={EditPlantValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, dirty, initialValues }) => (
          <Form className={css.modalContent}>
            <header className={css.header}>
              <h1 className={css.title}>Edit plant</h1>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className={css.closeBtn}
              >
                <IconX stroke={2} color="#424844" />
              </button>
            </header>
            <div className={css.modalForm}>
              <div className={css.imageBlock}>
                <div className={css.imageWrapper}>
                  <Image
                    src={previewUrl ?? data.photoUrl ?? '/images/plant.avif'}
                    fill
                    alt={data.nickname || 'Plant photo'}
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
                    onChange={handleChangeFile}
                    accept="image/jpeg,image/png,image/webp"
                    id="file"
                    className={css.chooseFileBtn}
                  />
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
                    disabled={isSpeciesLoading || isSpeciesError}
                    className={css.select}
                  >
                    {isSpeciesLoading && (
                      <option disabled>Loading species...</option>
                    )}
                    {isSpeciesError && (
                      <option disabled>Failed to load species</option>
                    )}
                    {!isSpeciesLoading &&
                      !isSpeciesError &&
                      species?.map(s => (
                        <option key={s._id} value={s._id}>
                          {s.commonName}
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
                  <div className={css.frequencyBlock}>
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
              <button
                type="button"
                onClick={closeModal}
                className={css.cancelBtn}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || (!dirty && !selectedFile)}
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
