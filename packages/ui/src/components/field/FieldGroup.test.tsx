import { render, screen } from '@testing-library/react';

import { ErrorMessage } from './ErrorMessage';
import { Field } from './Field';
import { FieldGroup } from './FieldGroup';
import { FieldGroupLabel } from './FieldGroupLabel';
import { FieldGroupWrapper } from './FieldGroupWrapper';
import { Input } from './Input';

import { Button } from '../button/Button';

const context = describe;

describe('FieldGroup', () => {
  context('with error', () => {
    it('renders error message', () => {
      render((
        <FieldGroup hasError>
          <FieldGroupLabel>전화번호</FieldGroupLabel>
          <FieldGroupWrapper>
            <Input aria-label="앞자리" />
            <Input aria-label="뒷자리" />
          </FieldGroupWrapper>
          <ErrorMessage>ERROR_MESSAGE</ErrorMessage>
        </FieldGroup>
      ));

      const message = screen.getByRole('alert');

      expect(message).toHaveTextContent('ERROR_MESSAGE');

      [screen.getByLabelText('앞자리'), screen.getByLabelText('뒷자리')].forEach((input) => {
        expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(input).toHaveAttribute('aria-describedby', message.id);
      });
    });
  });

  context('when required', () => {
    it('marks label and inputs as required', () => {
      render((
        <FieldGroup required>
          <FieldGroupLabel>주소</FieldGroupLabel>
          <FieldGroupWrapper>
            <Input aria-label="우편번호" />
          </FieldGroupWrapper>
        </FieldGroup>
      ));

      expect(screen.getByText('주소')).toHaveAttribute('data-required', 'true');
      expect(screen.getByLabelText('우편번호')).toBeRequired();
    });
  });

  context('when disabled', () => {
    it('disables nested inputs and buttons', () => {
      render((
        <FieldGroup disabled>
          <FieldGroupLabel>주소</FieldGroupLabel>
          <FieldGroupWrapper>
            <Field>
              <Input aria-label="우편번호" disabled={false} />
            </Field>
            <Button variant="emphasis">검색</Button>
          </FieldGroupWrapper>
        </FieldGroup>
      ));

      expect(screen.getByLabelText('우편번호')).toBeDisabled();
      expect(screen.getByRole('button', { name: '검색' })).toBeDisabled();
    });
  });
});
