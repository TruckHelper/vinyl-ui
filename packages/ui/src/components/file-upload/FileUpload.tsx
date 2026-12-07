'use client';

import type { ComponentProps, ReactNode } from 'react';
import { useId } from 'react';

import { FileUpload as ArkFileUpload } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { ErrorMessage } from '../field/ErrorMessage';
import { FieldContextProvider } from '../field/FieldContext';
import { createErrorId } from '../field/utils';
import { FileUploadControl, FileUploadControlContext, type FileUploadControlOptions } from './FileUploadControl';
import { FileUploadList } from './FileUploadList';

const Container = styled(ArkFileUpload.Root, {
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4',
    width: '100%',
    '&[data-variant=button]': { alignItems: 'flex-start' },
  },
});

type RootProps = ComponentProps<typeof ArkFileUpload.Root>;

export type FileUploadProps = FileUploadControlOptions & {
  children?: ReactNode;
  name: string;
  files: File[];
  accept?: RootProps['accept'];
  maxFiles?: number;
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  className?: string;
  onChangeFiles: ({ name, value }: {
    name: string;
    value: File[];
  }) => void;
  onRejectFiles?: ({ name, value }: {
    name: string;
    value: ArkFileUpload.FileRejection[];
  }) => void;
};

export function FileUpload({
  name,
  files,
  variant = 'dropzone',
  label,
  title,
  subText,
  buttonText,
  accept,
  maxFiles = 1,
  required = false,
  disabled = false,
  hasError = false,
  errorMessage,
  className,
  onChangeFiles,
  onRejectFiles,
  children,
}: FileUploadProps) {
  const inputId = useId();
  const errorId = createErrorId(inputId);
  const invalid = hasError || !!errorMessage;
  const describedBy = errorMessage ? errorId : undefined;

  const handleFileAccept = (details: ArkFileUpload.FileAcceptDetails) => {
    onChangeFiles({
      name,
      value: details.files,
    });
  };

  const handleFileReject = (details: ArkFileUpload.FileRejectDetails) => {
    if (details.files.length === 0) {
      return;
    }

    onRejectFiles?.({
      name,
      value: details.files,
    });
  };

  return (
    <FieldContextProvider
      value={{
        kind: 'field',
        inputId,
        errorId,
        required,
        hasError: invalid,
        disabled,
      }}
    >
      <Container
        className={className}
        data-variant={variant}
        name={name}
        acceptedFiles={files}
        accept={accept}
        maxFiles={maxFiles}
        required={required}
        disabled={disabled}
        invalid={invalid}
        ids={{ hiddenInput: inputId }}
        translations={{
          deleteFile: (file) => `Remove ${file.name}`,
        }}
        onFileAccept={handleFileAccept}
        onFileReject={handleFileReject}
      >
        <FileUploadControlContext.Provider value={{ variant, label, title, subText, buttonText, describedBy }}>
          {children ?? (
            <>
              <FileUploadControl />
              <FileUploadList />
            </>
          )}
        </FileUploadControlContext.Provider>
        <ErrorMessage>
          {errorMessage}
        </ErrorMessage>
        <ArkFileUpload.HiddenInput />
      </Container>
    </FieldContextProvider>
  );
}
