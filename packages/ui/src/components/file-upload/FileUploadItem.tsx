'use client';

import type { ReactNode } from 'react';

import { FileUpload as ArkFileUpload } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { Icon } from '../icon/Icon';

const Item = styled(ArkFileUpload.Item, {
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16',
    padding: '16',
    minWidth: '24rem',
    border: '1px solid',
    borderColor: 'layout.default-line',
    borderRadius: '8',
    backgroundColor: 'layout.bg-light',
  },
});

const ItemPreview = styled(ArkFileUpload.ItemPreview, {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: '4.8rem',
    height: '4.8rem',
    borderRadius: '8',
    backgroundColor: 'layout.bg-light-gray',
    color: 'text.default',
    fontSize: '2rem',
  },
});

const ItemInfo = styled('div', {
  base: {
    display: 'flex',
    flex: '1',
    alignItems: 'center',
    gap: '16',
    minWidth: '0',
  },
});

const ItemText = styled('div', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '0',
  },
});

const ItemName = styled(ArkFileUpload.ItemName, {
  base: {
    textStyle: 'body.medium-normal',
    overflow: 'hidden',
    color: 'text.default',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
});

const ItemSizeText = styled(ArkFileUpload.ItemSizeText, {
  base: {
    textStyle: 'body.small-light',
    color: 'text.soft',
  },
});

const ItemDeleteTrigger = styled(ArkFileUpload.ItemDeleteTrigger, {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    padding: '0',
    width: '2.4rem',
    height: '2.4rem',
    border: 'none',
    borderRadius: '4',
    backgroundColor: 'transparent',
    color: 'text.default',
    fontSize: '2rem',
    cursor: 'pointer',
    _focusVisible: {
      outline: '2px solid',
      outlineColor: 'layout.highlight-line',
      outlineOffset: '2px',
    },
    _disabled: {
      color: 'text.disable',
      cursor: 'not-allowed',
    },
  },
});

export function FileUploadItemDeleteTrigger({ className }: { className?: string }) {
  return (
    <ItemDeleteTrigger className={className}>
      <Icon name="x" />
    </ItemDeleteTrigger>
  );
}

export type FileUploadItemProps = {
  file: File;
  className?: string;
  children?: ReactNode;
};

export function FileUploadItem({ file, className, children }: FileUploadItemProps) {
  return (
    <Item file={file} className={className}>
      {children ?? (
        <>
          <ItemInfo>
            <ItemPreview>
              <Icon name="file" />
            </ItemPreview>
            <ItemText>
              <ItemName />
              <ItemSizeText />
            </ItemText>
          </ItemInfo>
          <FileUploadItemDeleteTrigger />
        </>
      )}
    </Item>
  );
}
