'use client';

import type { ReactNode } from 'react';

import { FileUpload as ArkFileUpload, useFileUploadContext } from '@ark-ui/react';

import { styled } from 'styled-system/jsx/factory';

import { FileUploadItem } from './FileUploadItem';

const ItemGroup = styled(ArkFileUpload.ItemGroup, {
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4',
    margin: '0',
    padding: '0',
    maxWidth: '100%',
    listStyle: 'none',
    '[data-variant=dropzone] > &': { width: '100%' },
  },
});

export type FileUploadListProps = {
  className?: string;
  children?: ReactNode;
};

export function FileUploadList({ className, children }: FileUploadListProps) {
  const { acceptedFiles } = useFileUploadContext();

  if (acceptedFiles.length === 0) {
    return null;
  }

  return (
    <ItemGroup className={className}>
      {children ?? acceptedFiles.map((file) => (
        <FileUploadItem key={`${file.name}-${file.size}-${file.lastModified}`} file={file} />
      ))}
    </ItemGroup>
  );
}
