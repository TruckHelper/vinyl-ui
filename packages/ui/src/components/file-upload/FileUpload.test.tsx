import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import {
  FileUpload, FileUploadControl, FileUploadItem, FileUploadItemDeleteTrigger, FileUploadList,
} from '../../file-upload';

const context = describe;

function createFile(name: string, type = 'application/pdf') {
  return new File([name], name, { type });
}

describe('FileUpload', () => {
  const handleChangeFiles = jest.fn();

  beforeEach(() => {
    handleChangeFiles.mockClear();
  });

  context('without files', () => {
    it('renders labelled dropzone and required file input', () => {
      render((
        <FileUpload
          name="document"
          files={[]}
          label="첨부 서류"
          subText="PDF만 올릴 수 있어요"
          required
          onChangeFiles={handleChangeFiles}
        />
      ));

      const input = screen.getByLabelText('첨부 서류', { selector: 'input' });
      const dropzone = screen.getByRole('button', { name: '첨부 서류' });

      expect(input).toHaveAttribute('name', 'document');
      expect(input).toBeRequired();
      expect(dropzone).toHaveTextContent('파일을 업로드해주세요');
      expect(dropzone).toHaveTextContent('PDF만 올릴 수 있어요');
      expect(dropzone).not.toHaveAttribute('aria-describedby');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });
  });

  context.each(['Enter', ' '])('when dropzone receives %p key', (key) => {
    it('opens file picker', async () => {
      render((
        <FileUpload
          name="document"
          files={[]}
          label="첨부 서류"
          onChangeFiles={handleChangeFiles}
        />
      ));

      const input = screen.getByLabelText('첨부 서류', { selector: 'input' });
      const openPicker = jest.spyOn(input, 'click');

      fireEvent.keyDown(screen.getByRole('button', { name: '첨부 서류' }), { key });

      await waitFor(() => expect(openPicker).toHaveBeenCalledTimes(1));
    });
  });

  context('when single file', () => {
    it('returns selected file', async () => {
      render((
        <FileUpload
          name="document"
          label="첨부 서류"
          files={[createFile('previous.pdf')]}
          onChangeFiles={handleChangeFiles}
        />
      ));

      const file = createFile('new.pdf');
      const input = screen.getByLabelText('첨부 서류', { selector: 'input' });
      fireEvent.input(input, { target: { files: [file] } });

      await waitFor(() => expect(handleChangeFiles).toHaveBeenCalledWith({
        name: 'document',
        value: [expect.objectContaining({ name: file.name })],
      }));
    });
  });

  context('with invalid files', () => {
    it('calls rejecting file handler', async () => {
      const current = createFile('previous.pdf');
      const accept = createFile('new.pdf');
      const reject = createFile('notes.txt', 'text/plain');
      const duplicate = createFile(current.name);
      const handleRejectFiles = jest.fn();

      render((
        <FileUpload
          name="document"
          label="첨부 서류"
          files={[current]}
          accept="application/pdf"
          maxFiles={3}
          onChangeFiles={handleChangeFiles}
          onRejectFiles={handleRejectFiles}
        />
      ));

      const input = screen.getByLabelText('첨부 서류', { selector: 'input' });
      fireEvent.input(input, { target: { files: [reject, duplicate, accept] } });

      await waitFor(() => {
        expect(handleChangeFiles).toHaveBeenCalledWith({
          name: 'document',
          value: [
            expect.objectContaining({ name: current.name }),
            expect.objectContaining({ name: accept.name }),
          ],
        });
        expect(handleRejectFiles).toHaveBeenCalledWith({
          name: 'document',
          value: [
            { file: expect.objectContaining({ name: reject.name }), errors: ['FILE_INVALID_TYPE'] },
            { file: expect.objectContaining({ name: duplicate.name }), errors: ['FILE_EXISTS'] },
          ],
        });
      });
    });
  });

  context('with custom file list', () => {
    it('renders sorted rows and removes selected file', async () => {
      const files = [createFile('b.pdf'), createFile('a.pdf')];

      render((
        <FileUpload
          name="document"
          files={files}
          maxFiles={2}
          label="첨부 서류"
          onChangeFiles={handleChangeFiles}
        >
          <FileUploadList>
            {[...files].sort((a, b) => a.name.localeCompare(b.name)).map((file) => (
              <FileUploadItem
                key={file.name}
                file={file}
              >
                <span>첨부: {file.name}</span>
                <FileUploadItemDeleteTrigger />
              </FileUploadItem>
            ))}
          </FileUploadList>
          <FileUploadControl />
        </FileUpload>
      ));

      const control = screen.getByRole('button', { name: '첨부 서류' });
      const list = screen.getByRole('list');
      expect(list.compareDocumentPosition(control) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

      const rows = within(list).getAllByRole('listitem');
      expect(rows).toHaveLength(2);
      expect(rows[0]).toHaveTextContent('첨부: a.pdf');
      expect(rows[1]).toHaveTextContent('첨부: b.pdf');

      fireEvent.click(within(list).getByRole('button', { name: 'Remove a.pdf' }));

      await waitFor(() => expect(handleChangeFiles).toHaveBeenCalledWith({
        name: 'document',
        value: [expect.objectContaining({ name: 'b.pdf' })],
      }));
    });
  });

  context('with same field name', () => {
    it('links each uploader to its own input and error', () => {
      render((
        <>
          <FileUpload
            name="document"
            files={[]}
            label="첫 번째 파일"
            errorMessage="첫 번째 오류"
            onChangeFiles={handleChangeFiles}
          />
          <FileUpload
            name="document"
            files={[]}
            label="두 번째 파일"
            errorMessage="두 번째 오류"
            onChangeFiles={handleChangeFiles}
          />
        </>
      ));

      const first = screen.getByLabelText('첫 번째 파일', { selector: 'input' });
      const second = screen.getByLabelText('두 번째 파일', { selector: 'input' });

      expect(first.id).not.toBe(second.id);
      expect(screen.getAllByRole('alert')).toHaveLength(2);
      expect(screen.getByRole('button', { name: '첫 번째 파일' }))
        .toHaveAccessibleDescription('첫 번째 오류');
      expect(screen.getByRole('button', { name: '두 번째 파일' }))
        .toHaveAccessibleDescription('두 번째 오류');
    });
  });

  context('when disabled', () => {
    it('disables trigger, input and delete buttons', () => {
      render((
        <FileUpload
          name="document"
          label="첨부 서류"
          files={[createFile('report.pdf')]}
          variant="button"
          disabled
          onChangeFiles={handleChangeFiles}
        />
      ));

      expect(screen.getByRole('button', { name: '파일 첨부' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Remove report.pdf' })).toBeDisabled();
      expect(screen.getByLabelText('첨부 서류', { selector: 'input' })).toBeDisabled();
      expect(screen.queryByText('파일을 업로드해주세요')).not.toBeInTheDocument();
    });
  });
});
