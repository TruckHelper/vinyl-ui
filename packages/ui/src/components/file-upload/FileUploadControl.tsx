'use client';

import { createContext, useContext } from 'react';

import { FileUpload as ArkFileUpload } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { Label } from '../field/Label';
import { Icon } from '../icon/Icon';

const Dropzone = styled(ArkFileUpload.Dropzone, {
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16',
    paddingInline: '12',
    width: '100%',
    height: '16rem',
    border: '1px dashed',
    borderColor: 'layout.default-line',
    borderRadius: '8',
    backgroundColor: 'layout.bg-light',
    color: 'text.default',
    textAlign: 'center',
    cursor: 'pointer',
    outline: 'none',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '0.2s',
    _hover: {
      backgroundColor: 'layout.primary-subtle',
      borderColor: 'layout.highlight-line',
    },
    '&[data-dragging]': {
      backgroundColor: 'layout.primary-subtle',
      borderColor: 'layout.highlight-line',
    },
    '&[data-invalid]': {
      backgroundColor: 'layout.bg-issue',
      borderColor: 'layout.issue-line',
      _hover: {
        backgroundColor: 'layout.bg-issue',
        borderColor: 'layout.issue-line',
      },
    },
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'layout.highlight-line',
      outlineOffset: '2px',
    },
    _disabled: {
      backgroundColor: 'layout.bg-disable',
      borderColor: 'layout.highlight-line',
      color: 'text.disable',
      cursor: 'not-allowed',
      _hover: {
        backgroundColor: 'layout.bg-disable',
        borderColor: 'layout.highlight-line',
      },
    },
  },
});

const DropzoneIcon = styled('span', {
  base: {
    display: 'inline-flex',
    flexShrink: 0,
    fontSize: '2.4rem',
    color: 'text.soft',
  },
});

const DropzoneText = styled('span', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4',
  },
});

const DropzoneTitle = styled('span', {
  base: {
    textStyle: 'body.medium-normal',
  },
});

const DropzoneSubText = styled('span', {
  base: {
    textStyle: 'body.medium-light',
    color: 'text.soft',
    '[data-disabled] &': { color: 'text.disable' },
  },
});

const Trigger = styled(ArkFileUpload.Trigger, {
  base: {
    textStyle: 'button.medium-normal',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4',
    paddingInline: '16',
    paddingBlock: '12',
    border: '1px solid',
    borderColor: 'layout.default-line',
    borderRadius: '8',
    backgroundColor: 'layout.bg-light',
    color: 'text.default',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '0.2s',
    _hover: {
      backgroundColor: 'layout.primary-subtle',
      borderColor: 'layout.highlight-line',
    },
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'layout.highlight-line',
      outlineOffset: '2px',
    },
    _disabled: {
      backgroundColor: 'layout.bg-disable',
      borderColor: 'transparent',
      color: 'text.disable',
      cursor: 'not-allowed',
      _hover: {
        backgroundColor: 'layout.bg-disable',
        borderColor: 'transparent',
      },
    },
  },
});

const TriggerIcon = styled('span', {
  base: {
    display: 'inline-flex',
    flexShrink: 0,
    fontSize: '2rem',
  },
});

export type FileUploadControlOptions = {
  variant?: 'dropzone' | 'button';
  label?: string;
  title?: string;
  subText?: string;
  buttonText?: string;
};

export const FileUploadControlContext = createContext<FileUploadControlOptions & { describedBy?: string }>({});

export function FileUploadControl() {
  const {
    variant = 'dropzone',
    label,
    title = '파일을 업로드해주세요',
    subText,
    buttonText = '파일 첨부',
    describedBy,
  } = useContext(FileUploadControlContext);

  return (
    <>
      {label ? (
        <Label>
          {label}
        </Label>
      ) : null}
      {variant === 'dropzone' ? (
        <Dropzone aria-label={label ?? title} aria-describedby={describedBy}>
          <DropzoneIcon>
            <Icon name="upload" />
          </DropzoneIcon>
          <DropzoneText>
            <DropzoneTitle>
              {title}
            </DropzoneTitle>
            {subText ? (
              <DropzoneSubText>
                {subText}
              </DropzoneSubText>
            ) : null}
          </DropzoneText>
        </Dropzone>
      ) : (
        <Trigger aria-describedby={describedBy}>
          <TriggerIcon>
            <Icon name="paperclip" />
          </TriggerIcon>
          {buttonText}
        </Trigger>
      )}
    </>
  );
}
